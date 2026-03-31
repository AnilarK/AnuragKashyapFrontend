import { NavLink } from 'react-router-dom';
import { HeartPulse, Menu, X } from 'lucide-react';
import { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="header">
      <div className="header-container">
        <NavLink to="/" className="logo">
          <HeartPulse size={32} className="logo-icon" />
          <span className="logo-text">Dr. Sarah Jenkins</span>
        </NavLink>

        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <NavLink to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</NavLink>
          <NavLink to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</NavLink>
          <NavLink to="/services" className="nav-link" onClick={() => setIsMenuOpen(false)}>Services</NavLink>
          <NavLink to="/reviews" className="nav-link" onClick={() => setIsMenuOpen(false)}>Patient Reviews</NavLink>
          <NavLink to="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
          <NavLink to="/login" className="nav-link" onClick={() => setIsMenuOpen(false)}>Login</NavLink>
          <NavLink to="/contact" className="book-btn mobile-only" onClick={() => setIsMenuOpen(false)}>Book Appointment</NavLink>
        </nav>

        <NavLink to="/contact" className="book-btn desktop-only">Book Appointment</NavLink>

        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
