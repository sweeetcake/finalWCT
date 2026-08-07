import React from 'react';
import { Link } from 'react-router-dom';
import { User, ShoppingBag } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
        <div className="logo">
            <span className="logo-accent">sweet</span>cake
        </div>
        <nav className="nav-desktop">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/services" className="nav-link">Services</Link>
            <Link to="/about" className="nav-link">About us</Link>
            <Link to="/location" className="nav-link">Location & hours</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
        </nav>
        <div className="header-actions">
            <Link to="/account" className="account-trigger" aria-label="Account">
                <User />
                <span>Account</span>
            </Link>
            <button className="cart-trigger" id="cartTrigger" aria-label="Open cart">
                <ShoppingBag />
                <span className="cart-badge" id="cartBadge">0</span>
            </button>
        </div>
    </header>
  );
};

export default Header;
