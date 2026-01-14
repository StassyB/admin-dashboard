import React from "react";
import styles from "./Dashboard.module.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const sampleData = [
  { name: "Jan", value: 400 },
  { name: "Feb", value: 300 },
  { name: "Mar", value: 500 },
];

export default function Dashboard() {
  return (
    <div className={styles.page}>
      <div className={styles.cards}>
        <div className={styles.card}>Total Orders</div>
        <div className={styles.card}>Total Users</div>
        <div className={styles.card}>Revenue</div>
      </div>

      <div className={styles.chartBox}>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={sampleData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#2563eb" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
