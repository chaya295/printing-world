import { Link } from 'react-router-dom';
import styles from './Home.module.css'; 

export default function Home() {
  return (
    <div className={styles.homeWrapper}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>עולם ההדפסות</h1>
          <p className={styles.heroSubtitle}>כשאיכות פוגשת יצירתיות - בית של איכות</p>
          <div className={styles.heroButtons}>
            <Link to="/invitationsWedding" className={styles.heroBtn}>הזמנות חתונה</Link>
            <Link to="/invitationsBarMizva" className={styles.heroBtn}>הזמנות בר/בת מצווה</Link>
          </div>
        </div>
      </div>
      
      <div className={styles.services}>
        <h2 className={styles.servicesTitle}>השירותים שלנו</h2>
        <div className={styles.servicesGrid}>
          <Link to="/invitationsWedding" className={styles.serviceCard}>
            <h3>הזמנות חתונה</h3>
            <p>עיצובים ייחודיים ליום החשוב בחייכם</p>
          </Link>
          <Link to="/invitationsBarMizva" className={styles.serviceCard}>
            <h3>הזמנות בר/בת מצווה</h3>
            <p>חגיגת הבר/בת מצווה בסגנון מיוחד</p>
          </Link>
          <Link to="/blessing" className={styles.serviceCard}>
            <h3>ברכונים</h3>
            <p>ברכונים מעוצבים לכל אירוע</p>
          </Link>
          <Link to="/stickers" className={styles.serviceCard}>
            <h3>מדבקות</h3>
            <p>מדבקות אישיות בעיצובים שונים</p>
          </Link>
          <Link to="/branding" className={styles.serviceCard}>
            <h3>מיתוג לאירועים</h3>
            <p>פתרונות מיתוג מקצועיים</p>
          </Link>
          <Link to="/souvenirs" className={styles.serviceCard}>
            <h3>מזכרות</h3>
            <p>מזכרות מיוחדות לאירועים</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
