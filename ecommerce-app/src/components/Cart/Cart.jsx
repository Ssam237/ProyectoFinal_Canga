import React from 'react';
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';

const Cart = () => {
  const { cart, removeItem, getTotalPrice } = useCart();

  if (!cart || cart.length === 0) {
    return <div className="cart-container"><p>El carrito está vacío</p></div>;
  }

  return (
    <div className="cart-container">
      <h2>Carrito de compras</h2>
      {cart.map(item => (
        <CartItem
          key={item.id}
          item={item}
          onRemove={removeItem}
        />
      ))}
      <div className="cart-total">Total: ${getTotalPrice()}</div>
    </div>
  );
};

export default Cart;