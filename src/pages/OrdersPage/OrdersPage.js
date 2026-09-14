import React, { useState, useEffect } from "react";
import Loader from "../../components/UI/Loader/Loader";
import styles from "./OrdersPage.module.css";
import OrderTable from "../../components/OrderTable/OrderTable";
import { db } from "../../config/firebase";
import { useSelector } from "react-redux";
import { authSelector } from "../../redux/reducers/authReducer";
import { doc, getDoc } from "firebase/firestore";
import { toast } from "react-toastify";

const OrdersPage = () => {
  const { user } = useSelector(authSelector);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch user orders from firestore

  useEffect(() => {
    if (user) {
      fetchOrderData();
    }
  }, [user]);

  const fetchOrderData = async () => {
    try {
      setLoading(true);
      const docRef = doc(db, "order", user.uid);
      const snapDoc = await getDoc(docRef);

      if (snapDoc.exists()) {
        const existData = snapDoc.data();
        setOrders(existData.order);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!loading && !orders.length)
    return <h1 style={{ textAlign: "center" }}>No Orders Found!</h1>;

  return (
    <div className={styles.ordersContainer}>
      <h1>Your Orders</h1>
      {orders.map((order, idx) => {
        return <OrderTable order={order} key={idx} />;
      })}
    </div>
  );
};

export default OrdersPage;
