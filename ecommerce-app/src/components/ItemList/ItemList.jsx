import React from 'react';
import Item from '../Item/Item';

const ItemList = ({ products }) => {
    return (
        <div className="item-list">
            {products.length > 0 ? (
                products.map(product => (
                    <Item key={product.id} product={product} />
                ))
            ) : (
                <p>No products available</p>
            )}
        </div>
    );
};

export default ItemList;