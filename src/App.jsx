import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import { CartProvider } from './context/CartContext';
import './App.css';

function App() {
  const [user] = useState('Tomas');

  return (
    <CartProvider>
      <div style={{ paddingTop: '80px' }}>
        <h2 className='bienvenido'>¡Bienvenido {user} a VirtualPadelStore!</h2>
        <NavBar />
        
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/productos" element={<ItemListContainer />} />
          <Route path="/categoria/:categoryId" element={<ItemListContainer />} />
          <Route path="/producto/:id" element={<ItemDetailContainer />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/contacto" element={<h2>Página de Contacto</h2>} />
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;
