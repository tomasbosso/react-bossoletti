import React, { useState } from 'react';
import { collection, addDoc, doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '../main';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const [buyer, setBuyer] = useState({ name: '', email: '', phone: '' });
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Crear la orden
      const order = {
        buyer,
        items: cart,
        total: totalPrice,
        date: new Date(),
      };

      const docRef = await addDoc(collection(db, 'orders'), order);
      setOrderId(docRef.id);

      // Actualizar stock de cada producto
      for (const item of cart) {
        const productRef = doc(db, 'Productos', item.id);
        const productSnap = await getDoc(productRef);

        if (productSnap.exists()) {
          const newStock = productSnap.data().stock - item.quantity;
          await updateDoc(productRef, { stock: newStock });
        }
      }

      clearCart();
    } catch (error) {
      console.error('Error al crear la orden: ', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: 'center' }}>Procesando compra...</h2>;
  }

  if (orderId) {
    return (
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <h2>✅ ¡Compra finalizada con éxito!</h2>
        <p>Tu ID de orden es: <strong>{orderId}</strong></p>
        <button onClick={() => navigate('/')}>Volver al inicio</button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2>🧾 Finalizar compra</h2>
      <form onSubmit={handleSubmit} style={{ display: 'inline-block', textAlign: 'left', marginTop: '20px' }}>
        <div>
          <label>Nombre:</label>
          <input type="text" name="name" value={buyer.name} onChange={handleInputChange} required />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" name="email" value={buyer.email} onChange={handleInputChange} required />
        </div>
        <div>
          <label>Teléfono:</label>
          <input type="text" name="phone" value={buyer.phone} onChange={handleInputChange} required />
        </div>
        <button type="submit" style={{ marginTop: '20px' }}>Confirmar compra</button>
      </form>
    </div>
  );
};

export default Checkout;
