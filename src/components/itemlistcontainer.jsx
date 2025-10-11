import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../main';
import ItemList from './ItemList';

const ItemListContainer = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState('');
  const { categoryId } = useParams();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setMensaje('');

      try {
        // 🔹 Nombre exacto de la colección
        const productsRef = collection(db, 'Productos');

        let q = productsRef;

        if (categoryId) {
          // Filtramos por el campo categoryid
          q = query(productsRef, where('categoryid', '==', categoryId.toLowerCase()));
        }

        const querySnapshot = await getDocs(q);
        const products = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));

        setItems(products);
        if (products.length === 0) setMensaje('No hay productos para mostrar');
      } catch (error) {
        console.error('Error cargando productos:', error);
        setMensaje('Error cargando productos');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  return (
    <section style={{ padding: '20px' }}>
      <h2 className='bienvenido'>
        {categoryId ? `Categoría: ${categoryId}` : 'Catálogo de Productos'}
      </h2>

      {loading && <p>Cargando productos...</p>}
      {!loading && mensaje && <p>{mensaje}</p>}
      {!loading && !mensaje && <ItemList items={items} />}
    </section>
  );
};

export default ItemListContainer;
