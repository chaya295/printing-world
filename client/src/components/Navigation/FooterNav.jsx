import React from "react";
import styles from "./Navigation.module.css";

export default function FooterNav() {
  return (
    <footer className={styles.footer}>
      <p className={styles.footerLine}>עולם ההדפסות - תל ציון</p>
      <p className={styles.footerLine}>054-854-3029</p>
    </footer>
  );
}
