import React from 'react';

const Item = ({ product, onAddToCart }) => {
    const { id, title, price, image, stock } = product;

    const handleAddToCart = () => {
        if (stock > 0) {
            onAddToCart(product);
        }
    };

    return (
        <div className="item">
            <img src={image} alt={title} />
            <h3>{title}</h3>
            <p>Price: ${price}</p>
            <p>Stock: {stock}</p>
            <button onClick={handleAddToCart} disabled={stock === 0}>
                {stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
        </div>
    );
};

export default Item;