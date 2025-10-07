import React from 'react';
import { Link } from 'react-router-dom';

const ItemList = ({ items }) => {
  return (
    <div className="productos" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
      {items.map(product => (
        <div key={product.id} className="producto" style={{ border: '1px solid #ccc', borderRadius: '10px', padding: '10px', width: '220px' }}>
          <img 
            src={product.imageid} 
            alt={product.title} 
            style={{ width: '200px', height: '200px', objectFit: 'cover' }} 
          />
          <h3>{product.title}</h3>
          <p>Precio: ${product.price}</p>
          <Link to={`/producto/${product.id}`}>Ver detalle</Link>
        </div>
      ))}
    </div>
  );
};

export default ItemList;