import React from 'react';
import { Mail, Globe, Phone, MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
        <div className="footer-container">
            <div className="footer-col footer-brand">
                <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img src="/images/logo.png" alt="SweetCake Logo" style={{ height: '36px', width: 'auto', objectFit: 'contain' }} />
                    <span><span className="logo-accent"
                        style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)', fontWeight: 400, color: '#D81B60' }}>Sweet</span>Cake</span>
                </div>
                <p className="footer-desc">SweetCake brings joy to every celebration with freshly baked cakes, modern
                    designs, and a touch of love.</p>
            </div>

            <div className="footer-col">
                <h4 className="footer-title">Quick Links</h4>
                <ul className="footer-links">
                    <li><Link to="/services" className="footer-link-item"><ChevronRight /> New</Link></li>
                    <li><Link to="/about" className="footer-link-item"><ChevronRight /> Why Us</Link></li>
                    <li><Link to="/contact" className="footer-link-item"><ChevronRight /> Contact Us</Link></li>
                    <li><Link to="/account" className="footer-link-item"><ChevronRight /> SignIn</Link></li>
                    <li><Link to="/account" className="footer-link-item"><ChevronRight /> SignUp</Link></li>
                </ul>
            </div>

            <div className="footer-col">
                <h4 className="footer-title">Information</h4>
                <ul className="footer-info-list">
                    <li className="info-list-item">
                        <Mail />
                        <span>hello@example.com</span>
                    </li>
                    <li className="info-list-item">
                        <Globe />
                        <span>example.com</span>
                    </li>
                    <li className="info-list-item">
                        <Phone />
                        <span>+01 023-456-456</span>
                    </li>
                    <li className="info-list-item">
                        <MapPin />
                        <span>Phnom Penh</span>
                    </li>
                </ul>
            </div>
        </div>

        <div className="footer-bottom">
            <p>&copy; 2026 Sweetcake. All rights reserved.</p>
            <p>Handcrafted with love.</p>
        </div>
    </footer>
  );
};

export default Footer;
