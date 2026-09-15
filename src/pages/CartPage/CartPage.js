import { useCallback, useEffect, useState } from "react";
import Loader from "../../components/UI/Loader/Loader";
import ProductList from "../../components/Product/ProductList/ProductList";
import styles from "./CartPage.module.css";
import { useDispatch, useSelector } from "react-redux";
import {
  cardSelector,
  clearcard,
  getCardData,
} from "../../redux/reducers/cartReducer";
import { authSelector } from "../../redux/reducers/authReducer";
import { db } from "../../config/firebase";
import { arrayUnion, doc, getDoc, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(authSelector);
  const { cards: cartProducts } = useSelector(cardSelector);
  const [purchasing, setPurchasing] = useState(false);
  const [loading, setLoading] = useState(false);
  // Fetch all cart products for the user\\

  const fetchCardData = useCallback(async () => {
    setLoading(true);
    try {
      const docRef = doc(db, "card", user.uid);
      const snapDoc = await getDoc(docRef);
      if (snapDoc.exists()) {
        const cartData = snapDoc.data().cards || [];
        dispatch(getCardData(cartData));
      } else {
        toast.error("No products in Cart!");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [user, dispatch]); // ✅ dependencies यहाँ

  useEffect(() => {
    if (user) fetchCardData();
  }, [user, fetchCardData]); // ✅ अब warning नहीं आएगी

  const totalPrice = cartProducts.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const purchaseProductsHandler = async () => {
    // Write code to purchase the item present in the cart
    setPurchasing(true);
    const docRef = doc(db, "order", user.uid);
    const cartRef = doc(db, "card", user.uid);
    try {
      await setDoc(
        docRef,
        {
          order: arrayUnion({
            item: [...cartProducts],
            purchasedAt: Date.now(),
          }),
        },
        { merge: true },
      );
      await setDoc(cartRef, { cards: [] });

      dispatch(clearcard());
      navigate("/myorders");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setPurchasing(false);
    }

    // Redirect the user to orders page after successful purchase

    // Clear the item present in the cart after successful purchase
  };

  if (loading) return <Loader />;

  return (
    <div className={styles.cartPageContainer}>
      {/*cartProduct here is the array of item present in the cart for the user yu can change this as per your need */}
      {!!cartProducts?.length && (
        <aside className={styles.totalPrice}>
          <p>TotalPrice:- ₹{totalPrice}/-</p>
          <button
            className={styles.purchaseBtn}
            onClick={() => {
              purchaseProductsHandler();
            }}
          >
            {purchasing ? "Purchasing" : "Purchase"}
          </button>
        </aside>
      )}
      {!!cartProducts?.length ? (
        <ProductList onCart={true} products={cartProducts} />
      ) : (
        <h1>Cart is Empty!</h1>
      )}
    </div>
  );
};

export default CartPage;
