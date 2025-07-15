import requests from "../tools/requests";
import styles from './ShoppingCart.module.css';
import { useEffect, useState } from 'react';
import { useAuth } from "../tools/AuthContext";


export default function Orders() {
    const [adminCart, setAdminCart] = useState([]);
    const { user } = useAuth();


    useEffect(() => {
        const fetchOrders = async () => {
            try {
                
                const orders = await requests.get(`shoppingCart/allOrders/?isPaid=1&isPlaced=0`);

                setAdminCart(orders || []);
            } catch (error) {
                console.error("Error fetching orders:", error);
            }
        };
        fetchOrders();
    }, [user]);
    return (
        <div className={styles.cartContainer}>
            <h2 className={styles.title}>עגלת קניות</h2>

            <ul className={styles.itemList}>
                {adminCart.length === 0 && <li className={styles.empty}>העגלה ריקה</li>}
                {adminCart.map((item, index) => (
                    <li key={index} className={styles.item}>
                        <div className={styles.itemContent}>
                            <img src={item.src} />
                        </div>
                    </li>
                ))}
            </ul>              
        </div>
    );
}