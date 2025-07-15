import React, { createContext, useContext, useEffect, useState } from 'react';
import requests from './requests';


const CartContext = createContext();

export function CartProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("currentUser") !== null);
    const [cartItems, setCartItems] = useState(() => {
        const saved = localStorage.getItem('cartItems');
        return saved ? JSON.parse(saved) : [];
    });
    const [pricesOfItem, setPricesOfItem] = useState();

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    // useEffect(() => {
    //     localStorage.setItem('cartItems', JSON.stringify(cartItems));
    // }, [cartItems]);

    useEffect(() => {
        const postCart = async () => {
            if (cartItems.length > 0) {
                await requests.post('shoppingCart', {
                    cartItems: cartItems,
                    id: JSON.parse(localStorage.getItem("currentUser"))
                }, 'POST');
            }
        };
        if (isLoggedIn) {
            postCart();
        }
    }, [cartItems]);

    const addItemToCart = (item, prices) => {
        setCartItems((prevItems) => {
            const updatedItems = [...prevItems, item];
            localStorage.setItem('cartItems', JSON.stringify(updatedItems));
            return updatedItems;
        });
        setPricesOfItem(prices);
    };


    const removeItemFromCart = (itemToRemove) => {
        setCartItems((prevItems) => prevItems.filter(item => item !== itemToRemove));
    };

    return (
        <CartContext.Provider value={{ cartItems, isLoggedIn, addItemToCart, setCartItems, removeItemFromCart, setIsLoggedIn, pricesOfItem}}>
            {children}
        </CartContext.Provider>
    );
}
export const useCart = () => useContext(CartContext);