import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar'; // si ya lo tenés creado
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import './App.css';

function App() {
  const [user] = useState('Tomas');

  return (
    <div style={{ paddingTop: '80px' }}>
      <h2 className='bienvenido'>¡Bienvenido {user} a VirtualPadelStore!</h2>
      <NavBar />
      
      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/productos" element={<ItemListContainer />} />
        <Route path="/producto/:id" element={<ItemDetailContainer />} />
        <Route path="/contacto" element={<h2>Página de Contacto</h2>} />
      </Routes>
    </div>
  );
}

export default App;