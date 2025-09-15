import React from 'react';
import { Link } from 'react-router-dom';

const ItemList = ({ items }) => {
  return (
    <div className="productos">
      {items.map(product => (
        <div key={product.id} className="producto">
          <h3>{product.name}</h3>
          <p>Precio: ${product.price}</p>
          <Link to={`/producto/${product.id}`}>Ver detalle</Link>
        </div>
      ))}
    </div>
  );
};

export default ItemList;