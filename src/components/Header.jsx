import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <span className="logo">Портфоліо</span>
        
        <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
        
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Головна</NavLink>
          <NavLink to="/projects" onClick={() => setMenuOpen(false)}>Проєкти</NavLink>
          <NavLink to="/contacts" onClick={() => setMenuOpen(false)}>Контакти</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;