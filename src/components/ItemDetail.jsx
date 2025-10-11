import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

// Usamos el mismo mapeo de imágenes
const imageMap = {
  "royal": "https://royalpadel.com/wp-content/uploads/2024/11/FURY-2-304x304.png",
  "nox": "https://acdn-us.mitiendanube.com/stores/919/712/products/paleta-nox-at-pro-cup-genius-eva-1-fb1f827369aa0449a817180536102089-1024-1024.png",
  "bullpadel": "https://sportotalar.vtexassets.com/arquivos/ids/571554/467393-1128-MULTICOLOR_1.png?v=638616802431500000",
  "pantalon": "https://acdn-us.mitiendanube.com/stores/001/391/095/products/recurso-296-e5f9cac80a1655617f17151656488932-1024-1024.png",
  "gorra": "https://www.padelvice.com/wp-content/uploads/gorra-bullpadel-bpg-2311-blanco-2024-08-22-gorra-bullpadel-bpg-2311-blanco-2.png",
  "chomba": "https://acdn-us.mitiendanube.com/stores/002/594/658/products/1-5ef4071a74332c092917588179563601-1024-1024.png",
  "cubrepaleta": "https://acdn-us.mitiendanube.com/stores/001/391/095/products/bolsobullpadeltourazulmno_2-4ffe-8cf1bae57c80f4b06617453643482134-1024-1024.png",
  "pelotitas": "https://acdn-us.mitiendanube.com/stores/069/005/products/adidas-bolas-speed-rx-5c54e4bb48fd92f6eb17225189833711-1024-1024.jpg",
  "grip": "https://allforpadel.com/5306-large_default/adidas-box-of-padel-overgrip-25-units-white-black-and-red.jpg"
};

const defaultImage = "https://via.placeholder.com/300x300?text=Sin+Imagen";

const ItemDetail = ({ product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const key = product.imageid?.toLowerCase() || product.title?.toLowerCase().replace(/\s+/g, '');
  const imageUrl = imageMap[key] || product.imageid || defaultImage;

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
  };

  const increase = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  return (
    <div className="detalle-producto" style={{ textAlign: 'center', marginTop: '20px' }}>
      <img
        src={imageUrl}
        alt={product.title}
        style={{ width: '300px', height: '300px', objectFit: 'cover', borderRadius: '10px' }}
      />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>Precio: ${product.price}</p>
      <p>Stock disponible: {product.stock}</p>

      {!added ? (
        <div style={{ marginTop: '15px' }}>
          <div>
            <button onClick={decrease}>-</button>
            <span style={{ margin: '0 10px' }}>{quantity}</span>
            <button onClick={increase}>+</button>
          </div>
          <button onClick={handleAdd} style={{ marginTop: '10px' }}>
            Agregar al carrito
          </button>
        </div>
      ) : (
        <p style={{ color: 'green', marginTop: '10px' }}>✅ Producto agregado al carrito</p>
      )}
    </div>
  );
};

export default ItemDetail;
