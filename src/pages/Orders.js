import React from "react";
import styles from "./Dashboard.module.css";

export default function Orders() {
  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>Orders</h2>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#1023</td>
              <td>John Doe</td>
              <td>Pending</td>
              <td>$120</td>
            </tr>
            <tr>
              <td>#1024</td>
              <td>Jane Smith</td>
              <td>Completed</td>
              <td>$340</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
