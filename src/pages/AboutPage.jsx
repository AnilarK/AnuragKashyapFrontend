import { useEffect, useState } from 'react';
import { getDoctorProfile, getAchievements } from '../services/doctorService';
import AchievementsList from '../components/AchievementsList';
import './PageStyles.css';

const AboutPage = () => {
  const [doctor, setDoctor] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [docRes, achRes] = await Promise.all([
          getDoctorProfile(),
          getAchievements()
        ]);
        setDoctor(docRes.data);
        setAchievements(achRes.data);
      } catch (error) {
        console.error("Error fetching doctor profile:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading || !doctor) return <div className="loading-spinner">Loading doctor profile...</div>;

  return (
    <div className="page-wrapper">
      <div className="page-header bg-blue">
        <div className="container">
          <h1>About {doctor.name}</h1>
          <p className="lead">{doctor.title}</p>
        </div>
      </div>
      
      <div className="container py-4">
        <div className="about-grid">
          <div className="about-image">
            <img src={doctor.image} alt={doctor.name} className="profile-img shadow-lg" />
          </div>
          <div className="about-content">
            <h2>Professional Journey</h2>
            <p className="bio-text">
              Dr. Anurag Kashyap is a distinguished Consultant Ophthalmic Surgeon with a remarkable academic and professional
              background. Having earned his MS in Ophthalmology with a Gold Medal from the prestigious RIO BHU, he has
              consistently demonstrated excellence in both clinical practice and surgical expertise.
            </p>
            <p className="bio-text">
              His fellowship at Sankara Eye Foundation has equipped him with advanced skills in complex surgical procedures,
              while his FAICO (Phaco) recognition in 2024 highlights his expertise in modern cataract surgery techniques.
            </p>
            <h3 className="mt-4 mb-2">Education & Credentials</h3>
            <ul className="credentials-list">
              <li>MS (Ophthalmology) Gold Medalist – RIO BHU</li>
              <li>Fellowship – Sankara Eye Foundation</li>
              <li>FAICO (Phaco), 2024</li>
              <li>FIOL</li>
            </ul>
          </div>
        </div>

        <div className="achievements-section mt-5">
          <h2 className="text-center mb-4">Notable Achievements</h2>
          <AchievementsList achievements={achievements} />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
