import React, { useState } from 'react';

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [qty, setQty] = useState(initial);

  const inc = () => setQty(q => Math.min(q + 1, stock));
  const dec = () => setQty(q => Math.max(q - 1, 1));

  const handleAdd = () => {
    if (qty <= 0) return;
    if (qty > stock) return;
    onAdd(qty);
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap: 10, alignItems:'flex-start' }}>
      <div style={{ display:'flex', gap: 10, alignItems:'center' }}>
        <button onClick={dec} disabled={qty <= 1}>-</button>
        <span>{qty}</span>
        <button onClick={inc} disabled={qty >= stock}>+</button>
      </div>
      <button onClick={handleAdd}>Agregar {qty} al carrito</button>
      <small>Stock: {stock}</small>
    </div>
  );
};

export default ItemCount;
