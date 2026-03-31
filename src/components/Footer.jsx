import { HeartPulse, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <HeartPulse size={28} className="logo-icon" />
            <span>Dr. Sarah Jenkins</span>
          </Link>
          <p className="footer-bio">
            Compassionate, comprehensive cardiovascular care backed by over 15 years of clinical excellence.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/about">About Dr. Jenkins</Link></li>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/reviews">Patient Reviews</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Info</h3>
          <ul>
            <li><Phone size={18} /> (555) 123-4567</li>
            <li><Mail size={18} /> contact@drjenkins.mock</li>
            <li><MapPin size={18} /> 123 Medical Plaza, Suite 400<br/>San Francisco, CA 94143</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Dr. Sarah Jenkins. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
