import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, ShoppingBag, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { totalQuantity, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
        <img src="/images/logo.png" alt="SweetCake Logo" style={{ height: '36px', width: 'auto', objectFit: 'contain' }} />
        <span><span className="logo-accent">sweet</span>cake</span>
      </Link>

      <button className="menu-toggle" onClick={() => setMenuOpen((prev) => !prev)} aria-label="Toggle menu">
        <Menu />
      </button>

      <nav className="nav-desktop">
        <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
        <Link to="/services" className="nav-link" onClick={closeMenu}>Services</Link>
        <Link to="/about" className="nav-link" onClick={closeMenu}>About us</Link>
        <Link to="/location" className="nav-link" onClick={closeMenu}>Location & hours</Link>
        <Link to="/contact" className="nav-link" onClick={closeMenu}>Contact</Link>
      </nav>

      <div className={`nav-mobile ${menuOpen ? 'open' : ''}`}>
        <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
        <Link to="/services" className="nav-link" onClick={closeMenu}>Services</Link>
        <Link to="/about" className="nav-link" onClick={closeMenu}>About us</Link>
        <Link to="/location" className="nav-link" onClick={closeMenu}>Location & hours</Link>
        <Link to="/contact" className="nav-link" onClick={closeMenu}>Contact</Link>
      </div>

      <div className="header-actions">
        <Link to="/account" className="account-trigger" aria-label="Account">
          <User />
          <span>Account</span>
        </Link>
        <button className="cart-trigger" onClick={openCart} aria-label="Open cart">
          <ShoppingBag />
          <span className="cart-badge">{totalQuantity}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
