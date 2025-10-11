import React from 'react';
import { Link } from 'react-router-dom';
import CartWidget from './CartWidget';

const NavBar = () => {
  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 60, background:'#fff', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 20px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)', zIndex: 10 }}>
      <div>
        <Link to="/" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>VirtualPadelStore</Link>
      </div>

      <div style={{ display:'flex', gap: 16, alignItems:'center' }}>
        <Link to="/productos">Catálogo</Link>
        <Link to="/categoria/paleta">Paletas</Link>
        <Link to="/categoria/accesorios">Accesorios</Link>
        <Link to="/categoria/indumentaria">Indumentaria</Link>
        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;
