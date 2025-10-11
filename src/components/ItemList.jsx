import React from 'react';
import { Link } from 'react-router-dom';

// 🔹 Mapeo de imágenes según el título del producto
const productImages = {
  "paleta royal": "https://royalpadel.com/wp-content/uploads/2024/11/FURY-2-304x304.png",
  "paleta nox": "https://acdn-us.mitiendanube.com/stores/919/712/products/paleta-nox-at-pro-cup-genius-eva-1-fb1f827369aa0449a817180536102089-1024-1024.png",
  "paleta bullpadel": "https://sportotalar.vtexassets.com/arquivos/ids/571554/467393-1128-MULTICOLOR_1.png?v=638616802431500000",
  "pantalon": "https://acdn-us.mitiendanube.com/stores/001/391/095/products/recurso-296-e5f9cac80a1655617f17151656488932-1024-1024.png",
  "gorra": "https://www.padelvice.com/wp-content/uploads/gorra-bullpadel-bpg-2311-blanco-2024-08-22-gorra-bullpadel-bpg-2311-blanco-2.png",
  "chomba": "https://acdn-us.mitiendanube.com/stores/002/594/658/products/1-5ef4071a74332c092917588179563601-1024-1024.png",
  "cubre paleta": "https://acdn-us.mitiendanube.com/stores/001/391/095/products/bolsobullpadeltourazulmno_2-4ffe-8cf1bae57c80f4b06617453643482134-1024-1024.png",
  "pelotitas": "https://acdn-us.mitiendanube.com/stores/069/005/products/adidas-bolas-speed-rx-5c54e4bb48fd92f6eb17225189833711-1024-1024.jpg",
  "grip": "https://allforpadel.com/5306-large_default/adidas-box-of-padel-overgrip-25-units-white-black-and-red.jpg"
};


const defaultImage = "https://via.placeholder.com/200x200?text=Sin+Imagen";

const ItemList = ({ items }) => {
  return (
    <div className="productos" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
      {items.map(product => {
        const imageUrl = product.imageid || productImages[product.title?.toLowerCase()] || defaultImage;
        return (
          <div key={product.id} className="producto" style={{ border: '1px solid #ccc', borderRadius: '10px', padding: '10px', width: '220px', textAlign: 'center' }}>
            <img
              src={imageUrl}
              alt={product.title}
              style={{ width: '200px', height: '200px', objectFit: 'cover', borderRadius: '8px' }}
            />
            <h3>{product.title}</h3>
            <p>Precio: ${product.price}</p>
            <Link to={`/producto/${product.id}`}>Ver detalle</Link>
          </div>
        );
      })}
    </div>
  );
};

export default ItemList;
