import React, { useState } from "react";
import SidebarToggle from "./SidebarToggle";
import styles from "./Header.module.css";
import {
  FaMoon,
  FaSun,
  FaSearch,
  FaPlus,
  FaFilter,
  FaCalendarAlt,
  FaDownload,
  FaBell,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

/* ===== HEADER ACTION BUTTONS ===== */
export const AddBtn = ({ label }) => (
  <button className={styles.primary}>
    <FaPlus /> {label}
  </button>
);

export const FilterBtn = () => (
  <button className={styles.iconBtn}>
    <FaFilter />
  </button>
);

export const DateBtn = () => (
  <button className={styles.iconBtn}>
    <FaCalendarAlt />
  </button>
);

export const ExportBtn = () => (
  <button className={styles.iconBtn}>
    <FaDownload />
  </button>
);

/* ===== HEADER COMPONENT ===== */
export default function Header({ pageTitle, toggleSidebar, actions }) {
  const [isDark, setIsDark] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const toggleTheme = () => {
    const theme = document.documentElement.dataset.theme;
    document.documentElement.dataset.theme =
      theme === "dark" ? "light" : "dark";
    setIsDark(!isDark);
  };

  return (
    <header className={styles.header}>
      {/* Sidebar toggle */}
      <SidebarToggle onClick={toggleSidebar} />

      {/* Page title */}
      <span className={styles.title}>{pageTitle}</span>

      {/* Right-side actions */}
      <div className={styles.actions}>
        {/* Page-specific actions */}
        {actions}

        {/* Search input */}
        <div className={styles.search}>
          <FaSearch />
          <input placeholder="Search..." />
        </div>

        {/* Notifications */}
        <div className={styles.notificationContainer}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className={styles.iconBtn}
          >
            <FaBell />
          </button>
          {notifOpen && (
            <div className={styles.notificationDropdown}>
              <div className={styles.dropdownItem}>New Order Placed</div>
              <div className={styles.dropdownItem}>Product Stock Low</div>
              <div className={styles.dropdownItem}>User Signed Up</div>
            </div>
          )}
        </div>

        {/* Theme toggle */}
        <button onClick={toggleTheme} className={styles.iconBtn}>
          {isDark ? <FaSun /> : <FaMoon />}
        </button>

        {/* User profile dropdown */}
        <div className={styles.profileContainer}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className={styles.iconBtn}
          >
            <FaUserCircle />
          </button>
          {profileOpen && (
            <div className={styles.profileDropdown}>
              <button className={styles.dropdownItem}>
                <FaCog /> Settings
              </button>
              <button className={styles.dropdownItem}>
                <FaSignOutAlt /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
