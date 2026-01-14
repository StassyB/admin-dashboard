import styles from "./SidebarToggle.module.css";

export default function SidebarToggle({ onClick }) {
  return (
    <button className={styles.toggle} onClick={onClick} aria-label="Toggle sidebar">
      <span className={styles.lineSmall}></span>
      <span className={styles.lineMedium}></span>
      <span className={styles.lineLarge}></span>
    </button>
  );
}
