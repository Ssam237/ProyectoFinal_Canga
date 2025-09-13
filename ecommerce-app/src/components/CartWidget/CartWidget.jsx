import React, { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import cartIcon from '../../assets/cart-icon.png'; // Assuming you have a cart icon image in the assets folder

const CartWidget = () => {
    const { cartItems } = useContext(CartContext);
    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <div className="cart-widget">
            <img src={cartIcon} alt="Cart" />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </div>
    );
};

export default CartWidget;