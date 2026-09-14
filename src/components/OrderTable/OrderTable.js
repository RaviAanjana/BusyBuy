// import React from "react";
// import styles from "./OrderTable.module.css";
// import { convertDate } from "../../utils/utils";

// // Component to display user order in table format
// const OrderTable = ({ order }) => {
//   if (!order.length) return;
//   return (
//     <div style={{ textAlign: "center", marginTop: "2rem" }}>
//       {order[0]?.date && <h2>Ordered On:- {convertDate(order[0].date)}</h2>}

//       <table className={styles.table}>
//         <thead>
//           <tr>
//             <th>Title</th>
//             <th>Price</th>
//             <th>Quantity</th>
//             <th>Total Price</th>
//           </tr>
//         </thead>
//         <tbody>
//           {order.map((product, idx) => {
//             return (
//               <tr key={idx}>
//                 <td>{product.title.slice(0, 25) + "..."}</td>
//                 <td>{`₹ ${product.price} `}</td>
//                 <td>{`${product.quantity} `}</td>
//                 <td>{`₹ ${product.quantity * product.price}`}</td>
//               </tr>
//             );
//           })}
//           <tr></tr>
//         </tbody>
//         <tr className={styles.totalPrice}>
//           <td>
//             {/* Display total price of products for that particular order */}
//             {`₹ ${order.reduce((acc, currentProduct) => {
//               return acc + currentProduct.price * currentProduct.quantity;
//             }, 0)}`}
//           </td>
//         </tr>
//       </table>
//     </div>
//   );
// };

// export default OrderTable;
import React from "react";
import styles from "./OrderTable.module.css";
import { convertDate } from "../../utils/utils";

const OrderTable = ({ order }) => {
  if (!order?.item?.length) return null;

  // ✅ Calculate total once
  const totalPrice = order?.item?.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0,
  );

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
