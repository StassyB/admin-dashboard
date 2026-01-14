import { useState } from "react";
import Modal from "../components/Modal";
import styles from "./Dashboard.module.css";

export default function Users() {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.page}>
      <button onClick={() => setOpen(true)}>Add User</button>

      {open && (
        <Modal title="Add User" onClose={() => setOpen(false)}>
          <input placeholder="Name" />
          <input placeholder="Email" />
          <button>Save</button>
        </Modal>
      )}
    </div>
  );
}
