import React from 'react';

const CartItem = ({ item, onRemove }) => {
  return (
    <div className="cart-item">
      <img src={item.Imagen} alt={item.Nombre} />
      <div className="cart-item-details">
        <h3>{item.Nombre}</h3>
        <p>Precio: ${item.Precio}</p>
        <p>Cantidad: {item.quantity}</p>
        <p>Subtotal: ${item.Precio * item.quantity}</p>
      </div>
      <button onClick={() => onRemove(item.id)}>Eliminar</button>
    </div>
  );
};

export default CartItem;