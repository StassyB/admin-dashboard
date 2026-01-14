import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet, useLocation } from "react-router-dom";
import styles from "./Layout.module.css";

export default function Layout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const stored = localStorage.getItem("sidebarCollapsed");
    if (stored) setIsCollapsed(stored === "true");
  }, []);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
    localStorage.setItem("sidebarCollapsed", !isCollapsed);
  };

  const getTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Dashboard";
      case "/orders":
        return "Orders";
      case "/products":
        return "Products";
      case "/users":
        return "Users";
      case "/settings":
        return "Settings";
      default:
        return "";
    }
  };

  return (
    <div className={styles.layout}>
      <Sidebar isCollapsed={isCollapsed} />
      <div className={styles.main}>
        <Header pageTitle={getTitle()} toggleSidebar={toggleSidebar} />
        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
