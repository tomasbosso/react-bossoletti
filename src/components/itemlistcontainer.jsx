import React, { useEffect, useState } from 'react';
import { getProducts } from '../data/products';
import ItemList from './ItemList';
import { useParams } from 'react-router-dom';

const ItemListContainer = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState('');
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    getProducts(categoryId)
      .then(data => {
        setItems(data);
        if (data.length === 0) setMensaje('No hay productos para mostrar');
      })
      .catch(err => {
        console.error(err);
        setMensaje('Error cargando productos');
      })
      .finally(() => setLoading(false));
  }, [categoryId]);

  return (
    <section style={{ padding: '20px' }}>
      <h2 className='bienvenido'>Catálogo de Productos {categoryId ? `- ${categoryId}` : ''}</h2>
      {loading && <p>Cargando productos...</p>}
      {!loading && mensaje && <p>{mensaje}</p>}
      {!loading && <ItemList items={items} />}
    </section>
  );
};

export default ItemListContainer;