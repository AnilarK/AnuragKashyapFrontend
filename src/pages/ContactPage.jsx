import ContactForm from '../components/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './PageStyles.css';

const ContactPage = () => {
  return (
    <div className="page-wrapper">
      <div className="page-header bg-blue">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="lead">We're here to help you</p>
        </div>
      </div>
      
      <div className="container py-4">
        <div className="about-grid">
          <div className="contact-info">
            <h2 style={{fontSize: '2rem', marginBottom: '1rem'}}>Get in Touch</h2>
            <p className="text-light mb-4" style={{fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: '1.6'}}>
              Have questions or need to schedule an appointment? Reach out to us via phone, email, or by filling out the form.
            </p>
            
            <div style={{display:'flex', gap:'1.25rem', marginBottom:'2rem', alignItems: 'flex-start'}}>
              <div style={{color:'var(--primary-blue)', backgroundColor: '#eff6ff', padding: '1rem', borderRadius: '50%'}}>
                <MapPin size={24} />
              </div>
              <div>
                <h4 style={{marginBottom:'0.25rem', fontSize: '1.1rem'}}>Clinic Address</h4>
                <p className="text-light" style={{margin:0, lineHeight: 1.5}}>123 Medical Plaza, Suite 400<br/>San Francisco, CA 94143</p>
              </div>
            </div>

            <div style={{display:'flex', gap:'1.25rem', marginBottom:'2rem', alignItems: 'flex-start'}}>
              <div style={{color:'var(--primary-blue)', backgroundColor: '#eff6ff', padding: '1rem', borderRadius: '50%'}}>
                <Phone size={24} />
              </div>
              <div>
                <h4 style={{marginBottom:'0.25rem', fontSize: '1.1rem'}}>Phone Number</h4>
                <p className="text-light" style={{margin:0, lineHeight: 1.5}}>(555) 123-4567</p>
              </div>
            </div>

            <div style={{display:'flex', gap:'1.25rem', marginBottom:'2rem', alignItems: 'flex-start'}}>
              <div style={{color:'var(--primary-blue)', backgroundColor: '#eff6ff', padding: '1rem', borderRadius: '50%'}}>
                <Mail size={24} />
              </div>
              <div>
                <h4 style={{marginBottom:'0.25rem', fontSize: '1.1rem'}}>Email Address</h4>
                <p className="text-light" style={{margin:0, lineHeight: 1.5}}>contact@dranuragkashyap.mock</p>
              </div>
            </div>

            <div style={{display:'flex', gap:'1.25rem', marginBottom:'2rem', alignItems: 'flex-start'}}>
              <div style={{color:'var(--primary-blue)', backgroundColor: '#eff6ff', padding: '1rem', borderRadius: '50%'}}>
                <Clock size={24} />
              </div>
              <div>
                <h4 style={{marginBottom:'0.25rem', fontSize: '1.1rem'}}>Office Hours</h4>
                <p className="text-light" style={{margin:0, lineHeight: 1.5}}>Mon - Fri: 8:00 AM - 5:00 PM<br/>Sat - Sun: Closed</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form-wrapper">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
