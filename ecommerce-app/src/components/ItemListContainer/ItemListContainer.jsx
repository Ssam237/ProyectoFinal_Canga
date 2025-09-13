import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useCart } from '../../context/CartContext';

const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsCollection = collection(db, 'Productos');
        const productsSnapshot = await getDocs(productsCollection);
        const productsList = productsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(productsList);
      } catch (error) {
        console.error('Error al obtener productos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div className="loader">Cargando productos...</div>;
  if (products.length === 0) return <p>No hay productos disponibles</p>;

  return (
    <div className="product-list">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.Imagen} alt={product.Nombre} />
          <h2>{product.Nombre}</h2>
          <p>{product.Descripción}</p>
          <p>Precio: ${product.Precio}</p>
          <p>Stock: {product.Stock}</p>
          <button onClick={() => addItem(product, 1)}>Agregar al carrito</button>
        </div>
      ))}
    </div>
  );
};

export default ItemListContainer;