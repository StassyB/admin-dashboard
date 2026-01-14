import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaShoppingCart,
  FaBoxOpen,
  FaUsers,
  FaCog,
} from "react-icons/fa";
import styles from "./Sidebar.module.css";

import logoFull from "../assets/logo-full.png";
import logoIcon from "../assets/logo-icon.png";

const menuItems = [
  { name: "Dashboard", path: "/", icon: <FaTachometerAlt /> },
  { name: "Orders", path: "/orders", icon: <FaShoppingCart /> },
  { name: "Products", path: "/products", icon: <FaBoxOpen /> },
  { name: "Users", path: "/users", icon: <FaUsers /> },
  { name: "Settings", path: "/settings", icon: <FaCog /> },
];

export default function Sidebar({ isCollapsed }) {
  const location = useLocation();

  return (
    <aside className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ""}`}>
      
      {/* LOGO */}
      <div className={styles.logo}>
        <img
          src={isCollapsed ? logoIcon : logoFull}
          alt="Logo"
          className={isCollapsed ? styles.logoIcon : styles.logoFull}
        />
      </div>

      {/* MENU */}
      <nav className={styles.menu}>
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`${styles.menuItem} ${
              location.pathname === item.path ? styles.active : ""
            }`}
          >
            <span className={styles.icon}>{item.icon}</span>
            {!isCollapsed && <span>{item.name}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
