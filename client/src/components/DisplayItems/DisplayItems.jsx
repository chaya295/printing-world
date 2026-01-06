import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import requests from '../tools/requests';
import styles from './DisplayItems.module.css';
import { useAuth } from "../tools/AuthContext";

// קומפוננטת תמונה מותאמת עם lazy loading
const OptimizedImage = ({ src, alt, className }) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);
    
    const optimizedSrc = src.includes('cloudinary.com') 
        ? src.replace('/upload/', '/upload/c_fill,w_300,h_300,q_auto,f_auto/') 
        : src;
    
    return (
        <div className={styles.imageContainer}>
            {!isLoaded && !hasError && (
                <div className={styles.imagePlaceholder}>
                    <div className={styles.spinner}></div>
                </div>
            )}
            <img 
                src={optimizedSrc}
                alt={alt}
                className={`${className} ${isLoaded ? styles.loaded : styles.loading}`}
                onLoad={() => setIsLoaded(true)}
                onError={() => setHasError(true)}
                loading="lazy"
                style={{ display: hasError ? 'none' : 'block' }}
            />
            {hasError && (
                <div className={styles.errorPlaceholder}>
                    תמונה לא זמינה
                </div>
            )}
        </div>
    );
};

export default function DisplayItems() {
    const [itemsData, setItemsData] = useState([]);
    const [error, setError] = useState(null);
    const [prices, setPrices] = useState([]);
    const [loading, setLoading] = useState(true);
    const { category } = useParams();
    const { user } = useAuth();
    const [isAddItemDetails, setIsAddItemDetails] = useState(false);
    const [addItemDetails, setAddItemDetails] = useState({ category: category, src: '', backSrc: '' });

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const items = await requests.get(`inventory/?category=${category}`);
                let pricesCategory = category;
                if (
                    category === 'invitationsBarMizva' ||
                    category === 'invitationsBatMitzva' ||
                    category === 'invitationsWedding'
                ) {
                    pricesCategory = 'invitations';
                }
                const prices = await requests.get(`prices/?category=${pricesCategory}`);
                setItemsData(items);
                setPrices(prices);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [category]);

    const removeItem = async (id) => {
        try {
            await requests.delete(`inventory/${id}`);
            setItemsData(itemsData.filter(item => item.id !== id));
        } catch (error) {
            setError(error);
        }
    };

    const addItem = async (event) => {
        event.preventDefault();
        try {
            const newItem = await requests.post('inventory', addItemDetails, 'POST');
            setItemsData([...itemsData, { src: addItemDetails.src, backSrc: addItemDetails.backSrc, category: addItemDetails.category, id: newItem.body }]);
            setIsAddItemDetails(false);
        } catch (error) {
            setError(error);
        }
    };

    const addPrice = async (priceDetails) => {
        try {
            const newPrice = await requests.post('prices', priceDetails, 'POST');
            setPrices([...prices, newPrice]); // עדכון הרשימה עם המחיר החדש
        } catch (error) {
            console.error("Error adding price:", error);
        }
    };

    const uniqueSizes = [...new Set(prices.map(item => item.size))];

    if (loading) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.spinner}></div>
                <p>טוען פריטים...</p>
            </div>
        );
    }

    return (
        <div className={styles.itemsContainer}>
            {itemsData.map((item, i) => (
                <div key={i} className={styles.card}>
                    <Link to={`/${category}/current/${item.id}`} state={{ item, prices, category }}>
                        <OptimizedImage src={item.src} className={styles.image} alt={item.title} />
                        <div className={styles.title}>{item.title}</div>
                    </Link>
                    {user && user.role === 'admin' && (
                        <button onClick={() => removeItem(item.id)}>מחיקה</button>
                    )}
                </div>
            ))}

            {user && user.role === 'admin' && (
                <>
                    <button onClick={() => setIsAddItemDetails(true)}>הוספת פריט</button>
                    {isAddItemDetails && (
                        <form onSubmit={addItem} className={styles.contactForm}>
                            <input
                                type="text"
                                placeholder="תמונה קדמית"
                                value={addItemDetails.src}
                                onChange={e => setAddItemDetails(prev => ({ ...prev, src: e.target.value }))}
                                required
                                className={styles.input}
                            />
                            <input
                                type="text"
                                placeholder="תמונה אחורית"
                                value={addItemDetails.backSrc}
                                onChange={e => setAddItemDetails(prev => ({ ...prev, backSrc: e.target.value }))}
                                required
                                className={styles.input}
                            />
                            <button type="submit" className={styles.submitButton}>שמירה</button>
                            <button type="button" onClick={() => setIsAddItemDetails(false)} className={styles.submitButton}>ביטול</button>
                        </form>
                    )}

                    <h3>גודלים ייחודיים</h3>
                    {uniqueSizes.map((size, index) => (
                        <div key={index}>
                            {size}
                            {/* הוספת אפשרות להוסיף מחיר חדש עבור גודל זה */}
                            <button onClick={() => addPrice({ size, /* פרטי מחיר נוספים */ })}>הוסף מחיר עבור {size}</button>
                        </div>
                    ))}
                </>
            )}

            {error && <div className={styles.error}>שגיאה: {error.message}</div>}
        </div>
    );
}
