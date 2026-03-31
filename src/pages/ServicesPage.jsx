import { useEffect, useState } from 'react';
import { getServices } from '../services/doctorService';
import ServicesList from '../components/ServicesList';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './PageStyles.css';

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices()
      .then(res => setServices(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-spinner">Loading services...</div>;

  return (
    <div className="page-wrapper">
      <div className="page-header bg-blue">
        <div className="container">
          <h1>Our Specialties</h1>
          <p className="lead">Comprehensive eye care for your vision health</p>
        </div>
      </div>
      
      <div className="container py-4">
        <div className="text-center mb-5" style={{maxWidth: '800px', margin: '0 auto'}}>
          <p className="lead text-light">
            Dr. Kashyap and his team use the latest technology and evidence-based care to diagnose, treat, and manage a wide range of eye conditions.
          </p>
        </div>
        
        <ServicesList services={services} />

        <div className="text-center mt-5 p-5 bg-light rounded" style={{backgroundColor: '#f8fafc', borderRadius: '1rem', marginTop: '4rem'}}>
          <h3 style={{fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--text-main)'}}>Need a Consultation?</h3>
          <p className="text-light mb-4 text-lg">Schedule an appointment with Dr. Kashyap to discuss your vision needs.</p>
          <Link to="/contact" className="btn btn-primary" style={{marginTop:"1rem"}}>Book Appointment <ArrowRight size={18} /></Link>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
