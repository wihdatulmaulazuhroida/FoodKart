import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { syncCartToFirebase, getCartFromFirebase } from '../services/dbService';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const { user } = useAuth();

    // Load initial cart
    useEffect(() => {
        const loadCart = async () => {
            if (user) {
                // Logged in: fetch from Firebase
                const firebaseCart = await getCartFromFirebase(user.uid);
                if (firebaseCart && firebaseCart.length > 0) {
                    setCart(firebaseCart);
                } else {
                    // Check local storage if firebase is empty (migration)
                    const storedCart = localStorage.getItem('foodkart_cart');
                    if (storedCart) {
                        const parsed = JSON.parse(storedCart);
                        setCart(parsed);
                        await syncCartToFirebase(user.uid, parsed);
                    }
                }
            } else {
                // Not logged in: fetch from localStorage
                const storedCart = localStorage.getItem('foodkart_cart');
                if (storedCart) {
                    setCart(JSON.parse(storedCart));
                }
            }
        };
        loadCart();
    }, [user]);

    // Sync cart to persistence
    useEffect(() => {
        const sync = async () => {
            if (user) {
                await syncCartToFirebase(user.uid, cart);
            }
            localStorage.setItem('foodkart_cart', JSON.stringify(cart));
        };
        sync();
    }, [cart, user]);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    };

    const updateQuantity = (productId, delta) => {
        setCart((prevCart) =>
            prevCart.map((item) => {
                if (item.id === productId) {
                    const newQuantity = Math.max(0, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            }).filter(item => item.quantity > 0)
        );
    };

    const clearCart = () => {
        setCart([]);
        localStorage.removeItem('foodkart_cart');
    };

    const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
