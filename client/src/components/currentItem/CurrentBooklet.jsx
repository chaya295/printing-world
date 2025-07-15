
import React, { useState, useEffect } from 'react';
import { useCart } from '../tools/CartContext';
import PayPalButton from '../Payment';
import { useLocation } from 'react-router-dom';
import styles from './CurrentPeice.module.css';

export default function CurrentBooklets() {
    const location = useLocation();
    const [item, setItem] = useState({ category: '', title: '', src: null, price: 0, item_id: null });
    const { addItemToCart } = useCart();
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        if (location.state) {
            setItem(location.state.item);
        }
    }, [location.state]);

    const calculateTotalPrice = () => {
        // חישוב מחיר אם יש צורך
        return item.price; // או כל חישוב אחר שאתה רוצה לבצע
    };

    useEffect(() => {
        const calculatedPrice = calculateTotalPrice();
        setTotalPrice(calculatedPrice);
        setItem(prev => ({ ...prev, price: calculatedPrice }));
    }, [item]);

    return (
        <div className={styles.wrapper}>
            {item && (
                <div className={styles.card}>
                    <h2 className={styles.title}>{item.title}</h2>
                    <img src={item.src} alt={item.title} className={styles.image} />
                    <div className={styles.total}>סה״כ: ₪{totalPrice}</div>
                    <div className={styles.actions}>
                        <button className={styles.button} onClick={() => addItemToCart(item)}>הוסף לעגלה</button>
                        <button className={styles.button}>מעבר לתשלום</button>
                    </div>
                </div>
            )}
        </div>
    );
}
