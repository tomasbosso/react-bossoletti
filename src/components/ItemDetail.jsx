import React from 'react';

const ItemDetail = ({ product }) => {
  return (
    <div className="detalle-producto">
      <h2>{product.name}</h2>
      <p>Precio: ${product.price}</p>
      <p>esta es una pala de alta calidad</p>
      <button>Agregar al carrito</button>
    </div>
  );
};

export default ItemDetail;