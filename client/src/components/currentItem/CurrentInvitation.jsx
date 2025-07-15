import React from 'react';
import { useState, useEffect } from 'react';
import { useCart } from '../tools/CartContext';
import PayMent from '../Payment';
import { useLocation } from 'react-router-dom';
import styles from './CurrentPeice.module.css';

export default function CurrentInvitation() {
    const location = useLocation();
    const [item, setItem] = useState({ category: '', type: '', size: '', quantity: 100, title: '', src: null, backSrc: null, price: 0, item_id: null });
    const { addItemToCart, } = useCart();
    const [selectedFile, setSelectedFile] = useState(null);
    const [beyondPayment, setBeyondPayment] = useState(false);
    const [quantity, setQuantity] = useState(100);
    const [totalPrice, setTotalPrice] = useState(0);
    const [prices, setPrices] = useState([]);
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        if (location.state) {
            if (location.state.currentItem) {
                setItem(location.state.currentItem);
            }
            else {
                setItem(prev => ({
                    ...prev,
                    src: location.state.item.src,
                    backSrc: location.state.item.backSrc,
                    category: location.state.category,
                    title: location.state.item.title,
                    item_id: location.state.item.id
                }));
            }
            setPrices(location.state.prices);

        }
    }, [location.state]);


    useEffect(() => {
        const calculatedPrice = calculateTotalPrice();
        setTotalPrice(calculatedPrice);
        setItem(prev => ({ ...prev, price: calculatedPrice }))
        setItem(prevItem => ({
            ...prevItem,
            price: calculatedPrice,
        }));
    }, [item.quantity, prices, item.size]);

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const calculateTotalPrice = () => {
        if (
            prices &&
            prices.length > 0 &&
            item.size &&
            item.type &&
            item.quantity
        ) {
            // סנן את כל המחירים המתאימים לסוג ולגודל
            const relevantPrices = prices
                .filter(
                    p =>
                        p.size === item.size &&
                        p.type === item.type
                )
                .sort((a, b) => b.quantity - a.quantity); // מהכמות הגבוהה לנמוכה

            // מצא את המחיר המתאים לכמות (הכי קרוב מלמטה)
            const priceItem = relevantPrices.find(p => item.quantity >= p.quantity);

            if (priceItem) {
                return priceItem.price * item.quantity;
            }
        }
        return 0;
    };

    const uniqueSizes = [...new Set(prices.map(item => item.size))];
    const uniqueTypes = [...new Set(prices.map(item => item.type))];
    return (
        <div className={styles.wrapper}>
            {item && (
                <div className={styles.card}>
                    <h2 className={styles.title}>{item.title}</h2>
                    <div className={styles.imagesRow}>
                        <img src={item.src} alt={item.title} className={styles.image} />
                        <img src={item.backSrc} alt={item.title + ' אחורית'} className={styles.image} />

                    </div>


                    <div className={styles.field}>
                        <label>בחר סוג נייר:</label>
                        <select value={item.type} onChange={(e) => { setItem(prev => ({ ...prev, type: e.target.value })) }} className={styles.select}>
                            <option value="">בחר סוג</option>
                            {uniqueTypes.map((type, index) => (
                                <option key={index} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.field}>
                        <label>בחר גודל:</label>
                        <div className={styles.radioGroup}>
                            {uniqueSizes.map((size, i) => (
                                <label key={i}>
                                    <input
                                        type="radio"
                                        value={size}
                                        checked={item.size === size}
                                        onChange={() => { setItem(prev => ({ ...prev, size: size })); }}
                                    />
                                    {size}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label>כמות:</label>
                        <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => setItem(prev => ({ ...prev, quantity: parseInt(e.target.value) }))}
                            min="1"
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.total}>סה״כ: ₪{totalPrice}</div>

                    <div className={styles.field}>
                        <label>העלה קובץ:</label>
                        <input type="file" onChange={handleFileChange} className={styles.input} />
                        {selectedFile && <div className={styles.fileName}>קובץ: {selectedFile.name}</div>}
                    </div>

                    <div className={styles.actions}>
                        <button className={styles.button} onClick={() => {
                            addItemToCart(item, prices)

                        }}>הוסף לעגלה</button>
                        <button className={styles.button} onClick={() => setBeyondPayment(true)}>מעבר לתשלום</button>
                    </div>

                    {beyondPayment && <Payment />}
                </div>
            )}
        </div>
    );
}
