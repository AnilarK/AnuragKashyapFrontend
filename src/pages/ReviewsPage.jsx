import { useEffect, useState } from 'react';
import { getReviews } from '../services/reviewService';
import TestimonialsList from '../components/TestimonialsList';
import ReviewForm from '../components/ReviewForm';
import './PageStyles.css';

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReviews()
      .then(res => setReviews(res.data))
      .finally(() => setLoading(false));
  }, []);

  // Calculate average rating
  const avgRating = reviews.length ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : "5.0";

  return (
    <div className="page-wrapper">
      <div className="page-header bg-blue">
        <div className="container">
          <h1>Patient Experiences</h1>
          <p className="lead">Real stories from real patients</p>
        </div>
      </div>
      
      <div className="container py-4">
        {loading ? (
          <div className="loading-spinner">Loading reviews...</div>
        ) : (
          <>
            <div className="text-center mb-5">
              <h2 className="display-4" style={{fontSize: '4rem', color: 'var(--primary-blue)', marginBottom: 0}}>{avgRating} <span className="text-light" style={{fontSize:'1.5rem'}}>/ 5.0</span></h2>
              <p className="text-light" style={{fontSize: '1.1rem', marginTop: '0.5rem'}}>Based on {reviews.length} reviews</p>
            </div>
            <TestimonialsList reviews={reviews} />
          </>
        )}

        <div className="mt-5 pt-5" style={{borderTop: '1px solid var(--border-color)', marginTop: '4rem', paddingTop: '4rem'}}>
          <ReviewForm />
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;
