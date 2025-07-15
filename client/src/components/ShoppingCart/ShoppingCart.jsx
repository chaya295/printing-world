import React, { useEffect } from 'react';
import { useCart } from "../tools/CartContext";
import requests from "../tools/requests";
import styles from './ShoppingCart.module.css';
import { Link } from "react-router-dom";


export default function ShoppingCart() {
    const { cartItems, removeItemFromCart, setCartItems,pricesOfItem } = useCart();

    const getUpdatedCart = async () => {
        const id = localStorage.getItem("currentUser");
        if (id) {
            try {
                const updatedCart = await requests.get(`shoppingCart/?user_id=${id}`);
                setCartItems(updatedCart || []);
                alert("הרכישה בוצעה בהצלחה!");
            } catch (error) {
                console.error("Error fetching updated cart:", error);
            }
        }
    };

    return (
        <div className={styles.cartContainer}>
            <h2 className={styles.title}>עגלת קניות</h2>
            <ul className={styles.itemList}>
                {cartItems.length === 0 ? (
                    <li className={styles.empty}>העגלה ריקה</li>
                ) : (
                    cartItems && cartItems.map((item, index) => (
                        <li key={index} className={styles.item}>
                            <div className={styles.itemContent}>
                                <Link
                                    to={`/${item.category}/current/${item.item_id}`}
                                    state={{item: item ,prices:pricesOfItem}}
                                    className={styles.itemLink}
                                >
                                    <img src={item.src} alt={item.title} />
                                </Link>
                                <button className={styles.removeButton} onClick={() => removeItemFromCart(item)}>הסר</button>
                            </div>
                        </li>
                    ))
                )}
            </ul>
            {cartItems.length > 0 && (
                <button className={styles.purchaseButton} onClick={getUpdatedCart}>ביצוע רכישה</button>
            )}
        </div>
    );
}
