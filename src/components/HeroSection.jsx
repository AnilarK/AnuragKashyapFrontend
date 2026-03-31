import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = ({ doctorName, title, imageSrc, tagline }) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-greeting">Welcome to our clinic</span>
          {doctorName && <span>{doctorName}</span>}
        </h1>
        <h2 className="hero-subtitle">{title}</h2>
        <p className="hero-tagline">{tagline}</p>
        <div className="hero-actions">
          <Link to="/contact" className="btn btn-primary">
            Schedule an Appointment <ArrowRight size={18} />
          </Link>
          <Link to="/services" className="btn btn-outline">
            Our Services
          </Link>
        </div>
      </div>
      <div className="hero-image-wrapper">
        <div className="hero-image-bg"></div>
        <img src={imageSrc} alt={`${doctorName} portrait`} className="hero-image" />
        <div className="hero-badge">
          <div className="badge-stat">15+</div>
          <div className="badge-text">Years Experience</div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
