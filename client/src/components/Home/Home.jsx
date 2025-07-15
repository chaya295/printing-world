import { useState } from 'react';

import styles from './Home.module.css'; 

export default function Home() {
  return (
    <div className={styles.homeWrapper}>
      <div className={styles.homeContent}>
        <h2>כשאיכות פוגשת יצירתיות</h2>
      <p>...עולם הדפוס, בית של איכות</p>
      </div>
    </div>
  );
}
