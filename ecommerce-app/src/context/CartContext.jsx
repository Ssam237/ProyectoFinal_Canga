import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    
    const [cart, setCart] = useState(() => {
        const storedCart = localStorage.getItem('cart');
        return storedCart ? JSON.parse(storedCart) : [];
    });

 
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addItem = (item, quantity) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    const totalQuantity = existingItem ? existingItem.quantity + quantity : quantity;

    if (totalQuantity > item.Stock) {
        toast.error('No hay suficiente stock disponible para este producto');
        return;
    }
    if (item.Stock === 0) {
        toast.error('Producto agotado');
        return;
    }
    if (existingItem) {
        setCart(cart.map(cartItem =>
            cartItem.id === item.id
                ? { ...existingItem, quantity: totalQuantity }
                : cartItem
        ));
    } else {
        setCart([...cart, { ...item, quantity }]);
    }
    toast.success('Producto agregado al carrito');
};

    const removeItem = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    const getTotalItems = () => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    };

    const getTotalPrice = () => {
        return cart.reduce((total, item) => total + (item.Precio * item.quantity), 0);
    };

    return (
        <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, getTotalItems, getTotalPrice }}>
            {children}
        </CartContext.Provider>
    );
};

export { CartContext };