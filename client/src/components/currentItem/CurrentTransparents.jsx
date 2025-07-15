import { useState, useEffect } from 'react';
import { useCart } from '../tools/CartContext';
import PayPalButton from '../Payment';
import { useLocation } from 'react-router-dom';
import styles from './CurrentPeice.module.css';

export default function CurrentInvitation() {
    const location = useLocation();
    const [item, setItem] = useState({ category: '', size: '', quantity: 100, title: '', src: null, price: 0, item_id: null });
    const { addItemToCart } = useCart();
    const [selectedFile, setSelectedFile] = useState(null);
    const [beyondPayment, setBeyondPayment] = useState(false);
    const [quantity, setQuantity] = useState(100);
    const [totalPrice, setTotalPrice] = useState(0);
    const [prices, setPrices] = useState([]);
    const [selectedSize, setSelectedSize] = useState('');

    useEffect(() => {
        if (location.state) {
            if (location.state.currentItem) {
                setItem(location.state.currentItem);
            } else {
                setItem(prevItem => ({
                    ...prevItem,
                    category: location.state.category,
                    src: location.state.item.src,
                    title: location.state.item.title,
                    item_id: location.state.item.id,
                }));
            }
            setPrices(location.state.prices);
        }
    }, [location.state]);

    useEffect(() => {
        const calculatedPrice = calculateTotalPrice();
        setTotalPrice(calculatedPrice);
        setItem(prevItem => ({
            ...prevItem,
            price: calculatedPrice,
        }));
    }, [quantity, prices, selectedSize]);

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const calculateTotalPrice = () => {
        if (prices && prices.length > 0 && selectedSize) {
            const priceItem = prices.find(priceItem => priceItem.size === selectedSize);
            if (priceItem) {
                return priceItem.price * quantity;
            }
        }
        return 0;
    };

    return (
        <div className={styles.wrapper}>
            {item && (
                <div className={styles.card}>
                    <h2 className={styles.title}>{item.title}</h2>
                    <img src={item.src} alt={item.title} className={styles.image} />

                    <div className={styles.field}>
                        <label>בחר גודל:</label>
                        {prices.map((priceItem, i) => (
                            <div key={i} className={styles.radioGroup}>
                                <input
                                    type="radio"
                                    value={priceItem.size}
                                    checked={selectedSize === priceItem.size}
                                    onChange={() => setSelectedSize(priceItem.size)}
                                />
                                <span>{priceItem.size}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className={styles.field}>
                <label>
                    כמות:
                    <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        min="1"
                        className={styles.input}
                    />
                </label>

                <div className={styles.total}>מחיר: ₪{totalPrice}</div>
            </div>

            <div className={styles.field}>
                <label>
                    העלה קובץ:
                    <input type="file" onChange={handleFileChange} className={styles.input} />
                </label>
                {selectedFile && <div className={styles.fileName}>קובץ שנבחר: {selectedFile.name}</div>}
            </div>

            <div className={styles.actions}>
                <button className={styles.button} onClick={() => addItemToCart(item)}>הוסף לעגלה</button>
                <button className={styles.button} onClick={() => { setBeyondPayment(true) }}>מעבר לתשלום</button>
            </div>
            {beyondPayment && <PayPalButton />}
        </div>
    );
}
