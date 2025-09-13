import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ItemDetail from '../ItemDetail/ItemDetail';
import { db } from '../../firebase/config'; // Import your Firebase config
import { doc, getDoc } from 'firebase/firestore';

const ItemDetailContainer = () => {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const itemDoc = doc(db, 'products', id); // Assuming 'products' is your collection name
                const itemData = await getDoc(itemDoc);
                if (itemData.exists()) {
                    setItem({ id: itemData.id, ...itemData.data() });
                } else {
                    console.log('No such document!');
                }
            } catch (error) {
                console.error('Error fetching item:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchItem();
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            {item ? <ItemDetail item={item} /> : <div>Item not found</div>}
        </div>
    );
};

export default ItemDetailContainer;