import { useEffect, useState } from 'react';
import HeroSection from '../components/HeroSection';
import ServicesList from '../components/ServicesList';
import TestimonialsList from '../components/TestimonialsList';
import { getDoctorProfile, getServices } from '../services/doctorService';
import { getReviews } from '../services/reviewService';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './PageStyles.css';

const HomePage = () => {
  const [data, setData] = useState({ doctor: null, services: [], reviews: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [docRes, servRes, revRes] = await Promise.all([
          getDoctorProfile(),
          getServices(),
          getReviews()
        ]);
        setData({
          doctor: docRes.data,
          services: servRes.data.slice(0, 3), // Show top 3 services
          reviews: revRes.data.slice(0, 2)    // Show top 2 reviews
        });
      } catch (error) {
        console.error("Error fetching home page data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="loading-spinner">Loading doctor profile...</div>;

  const { doctor, services, reviews } = data;

  return (
    <div className="home-page">
      <HeroSection 
        doctorName={doctor?.name} 
        title={doctor?.title}
        imageSrc={doctor?.image}
        tagline={doctor?.bio ? doctor.bio.substring(0, 100) + '...' : "Providing compassionate, comprehensive care for patients of all backgrounds."}
      />
      
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <h2>Our Specialized Services</h2>
            <p>We offer a comprehensive range of medical services tailored to your needs.</p>
          </div>
          <ServicesList services={services} />
          <div className="text-center mt-4">
            <Link to="/services" className="btn btn-outline">Explore All Services <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Patient Success Stories</h2>
            <p>Don't just take our word for it—read about real experiences from our patients.</p>
          </div>
          <TestimonialsList reviews={reviews} />
          <div className="text-center mt-4">
            <Link to="/reviews" className="btn btn-outline">View All Reviews <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
