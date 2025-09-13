import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';

const CheckoutForm = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const [form, setForm] = useState({ nombre: '', email: '', direccion: '' });
  const [orderId, setOrderId] = useState(null);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setOrderId(Math.floor(Math.random() * 1000000));
    clearCart();
  };

  if (orderId) {
    return (
      <div className="checkout-form">
        <h2>¡Gracias por tu compra!</h2>
        <p>Tu número de orden es: <b>{orderId}</b></p>
      </div>
    );
  }

  return (
    <div className="checkout-form">
      <h2>Finalizar compra</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Nombre:
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Dirección:
          <input
            type="text"
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
            required
          />
        </label>
        <div className="checkout-summary">
          <p>Total a pagar: <b>${getTotalPrice()}</b></p>
        </div>
        <button type="submit">Confirmar compra</button>
      </form>
    </div>
  );
};

export default CheckoutForm;