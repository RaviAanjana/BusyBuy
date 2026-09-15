import styles from "./OrderTable.module.css";
import { convertDate } from "../../utils/utils";

const OrderTable = ({ order }) => {
  if (!order?.item?.length) return null;

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      {/* ✅ Show order date if available */}
      {order.purchasedAt && (
        <h2 className={styles.orderDate}>
          Ordered On: {convertDate(order.purchasedAt)}
        </h2>
      )}

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total Price</th>
          </tr>
        </thead>
        <tbody>
          {order.item.map((product, idx) => (
            <tr key={idx}>
              <td>
                {product.title.length > 25
                  ? product.title.slice(0, 25) + "..."
                  : product.title}
              </td>
              <td>₹ {product.price}</td>
              <td>{product.quantity}</td>
              <td>₹ {product.price * product.quantity}</td>
            </tr>
          ))}
          <tr></tr>
        </tbody>
        <tfoot>
          <tr className={styles.totalPrice}>
            <td>
              {/* Display total price of products for that particular order */}
              {`₹ ${order.item.reduce((acc, currentProduct) => {
                return acc + currentProduct.price * currentProduct.quantity;
              }, 0)}`}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default OrderTable;
