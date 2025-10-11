import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { createOrder } from '../data/products';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, getTotal, clearCart } = useCart();
  const [buyer, setBuyer] = useState({ name:'', email:'', phone:'' });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  if (!cartItems || cartItems.length === 0) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Checkout</h2>
        <p>Carrito vacío. No se puede finalizar la compra.</p>
        <button onClick={() => navigate('/productos')}>Ir al catálogo</button>
      </div>
    );
  }

  const handleChange = (e) => setBuyer(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!buyer.name || !buyer.email || !buyer.phone) {
      setError('Completá todos los campos del comprador.');
      return;
    }

    const order = {
      buyer,
      items: cartItems.map(i => ({ id: i.id, title: i.title, price: i.price, quantity: i.quantity })),
      total: getTotal(),
      date: new Date().toISOString()
    };

    setLoading(true);
    try {
      const id = await createOrder(order);
      setOrderId(id);
      clearCart();
    } catch (err) {
      console.error(err);
      setError('Error generando la orden. Intentá nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Checkout</h2>

      {loading && <p>Generando orden...</p>}

      {!orderId ? (
        <>
          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', maxWidth:400, gap:8 }}>
            <input name="name" placeholder="Nombre" value={buyer.name} onChange={handleChange} />
            <input name="email" placeholder="Email" value={buyer.email} onChange={handleChange} />
            <input name="phone" placeholder="Teléfono" value={buyer.phone} onChange={handleChange} />
            {error && <p style={{ color:'red' }}>{error}</p>}

            <h3>Resumen</h3>
            <ul>
              {cartItems.map(i => <li key={i.id}>{i.title} x {i.quantity} — ${i.price * i.quantity}</li>)}
            </ul>
            <p>Total: ${getTotal()}</p>

            <button type="submit" disabled={loading}>Confirmar compra</button>
          </form>
        </>
      ) : (
        <div>
          <h3>¡Gracias! Tu orden fue generada.</h3>
          <p>ID de la orden: <strong>{orderId}</strong></p>
          <button onClick={() => navigate('/')}>Volver al inicio</button>
        </div>
      )}
    </div>
  );
};

export default Checkout;
