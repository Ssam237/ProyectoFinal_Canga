import React from 'react';
import ItemCount from '../ItemCount/ItemCount';

const ItemDetail = ({ item, onAdd }) => {
    if (!item) {
        return <div>Loading...</div>;
    }

    return (
        <div className="item-detail">
            <h2>{item.title}</h2>
            <img src={item.image} alt={item.title} />
            <p>{item.description}</p>
            <p>Price: ${item.price}</p>
            <ItemCount stock={item.stock} onAdd={onAdd} />
        </div>
    );
};

export default ItemDetail;