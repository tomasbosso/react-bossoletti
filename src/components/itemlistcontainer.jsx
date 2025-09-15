import React, { useEffect, useState } from 'react';
import { getProducts } from '../data/products';
import ItemList from './itemList';

const ItemListContainer = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getProducts().then(data => setItems(data));
  }, []);

  return (
    <section>
      <h2 className='bienvenido'>Catálogo de Productos</h2>
      <ItemList items={items} />
    </section>
  );
};

export default ItemListContainer;