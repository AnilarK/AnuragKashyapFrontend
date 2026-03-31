import { Heart, Activity, Stethoscope, ShieldCheck } from 'lucide-react';
import './ListsStyles.css';

const getIconForService = (name) => {
  const lower = name.toLowerCase();
  if (lower.includes('general') || lower.includes('consultation')) return <Stethoscope className="feature-icon" />;
  if (lower.includes('echo') || lower.includes('imaging')) return <Activity className="feature-icon" />;
  if (lower.includes('preventative')) return <ShieldCheck className="feature-icon" />;
  return <Heart className="feature-icon" />;
};

const ServicesList = ({ services = [] }) => {
  return (
    <div className="features-grid">
      {services.map((service) => (
        <div key={service.id} className="service-card">
          <div className="service-icon-wrapper">
            {getIconForService(service.name)}
          </div>
          <h3 className="service-title">{service.name}</h3>
          <p className="service-desc">{service.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ServicesList;
