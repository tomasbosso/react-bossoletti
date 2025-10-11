import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../data/products';
import ItemDetail from './ItemDetail';

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProductById(id).then(data => {
      setProduct(data);
    }).catch(err => {
      console.error(err);
    }).finally(()=> setLoading(false));
  }, [id]);

  return (
    <section style={{ padding: '20px' }}>
      {loading && <p>Cargando producto...</p>}
      {!loading && product ? <ItemDetail product={product} /> : (!loading && <p>Producto no encontrado</p>)}
    </section>
  );
};

export default ItemDetailContainer;
