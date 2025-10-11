import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeItem, clearCart, getTotal } = useCart();
  const navigate = useNavigate();

  if (!cartItems || cartItems.length === 0) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Carrito</h2>
        <p>El carrito está vacío.</p>
        <Link to="/productos"><button>Ir al catálogo</button></Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Carrito</h2>
      <table style={{ width: '100%', borderCollapse:'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign:'left' }}>Producto</th>
            <th>Cantidad</th>
            <th>Precio unit.</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map(item => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.quantity}</td>
              <td>${item.price}</td>
              <td>${item.price * item.quantity}</td>
              <td><button onClick={() => removeItem(item.id)}>Quitar</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total: ${getTotal()}</h3>

      <div style={{ display:'flex', gap:10 }}>
        <button onClick={() => navigate('/checkout')}>Finalizar compra</button>
        <button onClick={clearCart}>Vaciar carrito</button>
        <Link to="/productos"><button>Seguir comprando</button></Link>
      </div>
    </div>
  );
};

export default Cart;
