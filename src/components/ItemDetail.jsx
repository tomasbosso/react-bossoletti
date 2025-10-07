import React from 'react';

const ItemDetail = ({ product }) => {
  return (
    <div className="detalle-producto" style={{ textAlign: 'center', marginTop: '20px' }}>
      <img 
        src={product.imageid} 
        alt={product.title} 
        style={{ width: '300px', height: '300px', objectFit: 'cover', borderRadius: '10px' }} 
      />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>Precio: ${product.price}</p>
      <p>Stock disponible: {product.stock}</p>
      <button>Agregar al carrito</button>
    </div>
  );
};

export default ItemDetail;