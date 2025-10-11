import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartWidget = () => {
  const { getItemCount } = useCart();
  const count = getItemCount();

  return (
    <Link to="/cart" style={{ position: 'relative', display:'inline-block', textDecoration:'none', color:'#333' }}>
      <img src="https://img.icons8.com/ios-filled/24/000000/shopping-cart.png" alt="cart" />
      {count > 0 && (
        <span style={{ position:'absolute', top:-6, right:-10, background:'#e74c3c', color:'#fff', borderRadius:'50%', padding:'2px 6px', fontSize:12 }}>
          {count}
        </span>
      )}
    </Link>
  );
};

export default CartWidget;
