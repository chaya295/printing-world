import React, { useState, useEffect } from 'react'; 
import { useCart } from '../tools/CartContext'; 
import PayPalButton from '../Payment'; 
import { useLocation, useNavigate } from 'react-router-dom'; 
import styles from './CurrentPeice.module.css';

export default function CurrentEatingPage() {
    const location = useLocation();
    const navigate = useNavigate(); 
    const [item, setItem] = useState({ category: '', title: '', src: null, price: 0, item_id: null });
    const { addItemToCart } = useCart();
    const [totalPrice, setTotalPrice] = useState(0);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (location.state) {
            setItem(location.state.item);
        }
    }, [location.state]);

    const calculateTotalPrice = () => {
        return item.price; 
    };

    useEffect(() => {
        const calculatedPrice = calculateTotalPrice();
        if (calculatedPrice !== totalPrice) {
            setTotalPrice(calculatedPrice);
        }
    }, [item, totalPrice]);

    const handleAddToCart = () => {
        addItemToCart(item);
        setMessage('הפריט נוסף בהצלחה');
        
        setTimeout(() => {
            setMessage('');
        }, 3000);
    };

    const handlePayment = () => {
        navigate('/payment'); 
    };

    return (
        <div className={styles.wrapper}>
            {item && (
                <div className={styles.card}>
                    <h2 className={styles.title}>{item.title}</h2>
                    <img src={item.src} alt={item.title} className={styles.image} />
                    <div className={styles.total}>סה״כ: ₪{totalPrice}</div>
                    <div className={styles.actions}>
                        <button className={styles.button} onClick={handleAddToCart}>הוסף לעגלה</button>
                        <button className={styles.button} onClick={handlePayment}>מעבר לתשלום</button> 
                    </div>
                    {message && <div className={styles.message}>{message}</div>}
                </div>
            )}
        </div>
    );
}
