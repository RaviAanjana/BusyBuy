import React, { useEffect, useState } from "react";
import styles from "./ProductDetails.module.css";
import { useNavigate } from "react-router-dom";
import MinusIcon from "../../../UI/Icons/MinusIcon";
import PlusIcon from "../../../UI/Icons/PlusIcon";
import { useDispatch, useSelector } from "react-redux";
import { authSelector } from "../../../../redux/reducers/authReducer";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../../../config/firebase";
import {
  cardSelector,
  deleteItemAsyncState,
  getCardAsyncState,
  getCardData,
  removeCardAsyncState,
} from "../../../../redux/reducers/cartReducer";
import { toast } from "react-toastify";

const ProductDetails = ({
  title,
  price,
  productId,
  onCart,
  quantity,
  products,
}) => {
  const { user } = useSelector(authSelector);

  const { cards, loading, error } = useSelector(cardSelector);

  const [productAddingToCart, setProductAddingToCart] = useState(false);
  const [productRemovingFromCart, setProductRemovingCart] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const addProductToCart = async () => {
    const cardId = cards.findIndex((item) => item.id === productId);
    if (user == null) {
      return navigate("/signin");
    }
    try {
      setProductAddingToCart(true);
      await dispatch(getCardAsyncState({ data: products, userId: user.uid }));
      if (cardId !== -1) {
        toast.success("increase card count!");
      } else {
        toast.success("Product Added Successfully");
      }
    } catch (error) {
      toast.error(error);
    } finally {
      setProductAddingToCart(false);
    }
  };

  const removeProduct = async () => {
    setProductRemovingCart(true);
    await dispatch(deleteItemAsyncState({ productId, userId: user.uid }));
    setProductRemovingCart(false);
  };

  const handleAdd = async () => {
    // Function for Handling the product quantity increase
    dispatch(getCardAsyncState({ data: products, userId: user.uid }));
  };

  const handleRemove = async () => {
    dispatch(removeCardAsyncState({ productId, userId: user.uid }));

    // Handling the product quantity decrease
  };

  return (
    <div className={styles.productDetails}>
      <div className={styles.productName}>
        {title ? <p>{title.slice(0, 35)}...</p> : <p>Loading...</p>}
      </div>
      <div className={styles.productOptions}>
        <p>₹ {price}</p>
        {onCart && (
          <div className={styles.quantityContainer}>
            <MinusIcon handleRemove={handleRemove} />
            {quantity}
            <PlusIcon handleAdd={handleAdd} />
          </div>
        )}
      </div>
      {/* Conditionally Rendering buttons based on the screen */}
      {!onCart ? (
        <button
          className={styles.addBtn}
          title="Add to Cart"
          disabled={productAddingToCart}
          onClick={addProductToCart}
        >
          {productAddingToCart ? "Adding" : "Add To Cart"}
        </button>
      ) : (
        <button
          className={styles.removeBtn}
          title="Remove from Cart"
          onClick={removeProduct}
        >
          {productRemovingFromCart ? "Removing" : "Remove From Cart"}
        </button>
      )}
    </div>
  );
};

export default ProductDetails;
