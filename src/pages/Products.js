import React from "react";
import styles from "./Dashboard.module.css";

export default function Products() {
  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>Products</h2>

      <div className={styles.cards}>
        <div className={styles.card}>Laptop</div>
        <div className={styles.card}>Phone</div>
        <div className={styles.card}>Headphones</div>
      </div>
    </div>
  );
}
