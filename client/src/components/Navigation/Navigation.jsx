import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Login from "../Login/Login";
import styles from "./Navigation.module.css";
import { useAuth } from "../tools/AuthContext";

export default function Navigation() {

    const { user } = useAuth();
    const navigate = useNavigate();

    const handleSelectChange = (e) => {
        const value = e.target.value;
        if (value) {
            navigate(value);
        }
    };



    return (
        <>
            <header>
                <nav className={styles.nav}>
                    <img src="https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750871295/%D7%9C%D7%95%D7%92%D7%95_%D7%A2%D7%95%D7%9C%D7%9D_%D7%94%D7%94%D7%93%D7%A4%D7%A1%D7%95%D7%AA_%D7%AA%D7%9C%D7%A6_nlgihi.jpg" alt="logo" />
                    <select onChange={handleSelectChange}>
                        <option value="">הזמנות</option>
                        <option value="/invitationsBatMizva">הזמנות בת מצווה</option>
                        <option value="/invitationsBarMizva">הזמנות בר מצווה</option>
                        <option value="/invitationsWedding">הזמנות חתונה</option>
                    </select>

                    <Link to="/stickers">מדבקות שונות</Link>
                    <Link to="/branding">מיתוג לאירועים</Link>
                    <Link to="/souvenirs">מזכרות לאירועים</Link>
                                             <Link to="/blessing">ברכונים</Link>
                                             <Link to="/Mizmor">מזמור לתודה</Link>

                    <Link to="/EngagementAnnouncements">מודעות מאורסים</Link>
                    <Link to="/booklets">חוברות</Link>
                    <Link to="/eatingPage">דף אכיל</Link>
                    <Link to="/transparents">שקף טרנספר</Link>

                    {user && user.role === 'admin' ?
                        (<Link to="/orders">הזמנות שבוצעו</Link>)
                        : (<Link to="/shoppingCart">עגלת קניות</Link>)}
                    <Login />
                    <Link to="/contactUs">צור קשר</Link>
                </nav>
            </header>


        </>
    );
}