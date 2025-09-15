import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../data/products';
import ItemDetail from './itemDetail';

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then(data => setProduct(data));
  }, [id]);

  return (
    <section>
      {product ? <ItemDetail product={product} /> : <p>Cargando producto...</p>}
    </section>
  );
};

export default ItemDetailContainer;