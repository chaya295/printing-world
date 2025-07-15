import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Login from "../Login/Login";
import styles from "./Navigation.module.css";
import { useAuth } from "../tools/AuthContext";

export default function Navigation() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [showMenu, setShowMenu] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleSelectChange = (e) => {
        const value = e.target.value;
        if (value) {
            navigate(value);
        }
    };

    return (
        <header className={styles.navContainer}>
            <nav className={styles.nav}>
                <img
                    src="https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750871295/%D7%9C%D7%95%D7%92%D7%95_%D7%A2%D7%95%D7%9C%D7%9D_%D7%94%D7%94%D7%93%D7%A4%D7%A1%D7%95%D7%AA_%D7%AA%D7%9C%D7%A6_nlgihi.jpg"
                    alt="logo"
                    className={styles.logo}
                />

                <div
                    className={styles.dropdownWrapper}
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                >
                    <span className={styles.navItem}>הזמנות</span>
                    {isDropdownOpen && (
                        <div>
                            <Link to="/invitationsBatMizva" className={styles.dropdownItem}>הזמנות בת מצווה</Link>
                            <Link to="/invitationsBarMizva" className={styles.dropdownItem}>הזמנות בר מצווה</Link>
                            <Link to="/invitationsWedding" className={styles.dropdownItem}>הזמנות חתונה</Link>
                        </div>
                    )}
                </div>

                <Link className={styles.navItem} to="/blessing">ברכונים</Link>
                <Link className={styles.navItem} to="/stickers">מדבקות שונות</Link>
                <Link className={styles.navItem} to="/branding">מיתוג לאירועים</Link>
                <Link className={styles.navItem} to="/souvenirs">מזכרות לאירועים</Link>
                <Link className={styles.navItem} to="/EngagementAnnouncements">מודעות מאורסים</Link>
                <Link className={styles.navItem} to="/booklets">חוברות</Link>
                <Link className={styles.navItem} to="/eatingPage">דף אכיל</Link>
                <Link className={styles.navItem} to="/transparents">שקף טרנספר</Link>
                
                {user?.role === "admin" ? (
                    <Link className={styles.navItem} to="/orders">הזמנות שבוצעו</Link>
                ) : (
                    <Link className={styles.navItem} to="/shoppingCart">עגלת קניות</Link>
                )}
                <Link className={styles.navItem} to="/contactUs">צור קשר</Link>
            </nav>

            <div className={styles.loginBar}>
                <Login />
            </div>

            {showMenu && (
                <div className={styles.menuContainer}>
                    <Link to="/invitationsBatMizva" className={styles.menuItem}>הזמנות בת מצווה</Link>
                    <Link to="/invitationsBarMizva" className={styles.menuItem}>הזמנות בר מצווה</Link>
                    <Link to="/invitationsWedding" className={styles.menuItem}>הזמנות חתונה</Link>
                </div>
            )}
        </header>
    );
}
