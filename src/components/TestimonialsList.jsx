import { Star } from 'lucide-react';
import './TestimonialsList.css';

const TestimonialItem = ({ review }) => {
  return (
    <div className="testimonial-card">
      <div className="testimonial-rating">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={18} className={i < review.rating ? 'star-filled' : 'star-empty'} fill={i < review.rating ? 'currentColor' : 'none'} />
        ))}
      </div>
      <p className="testimonial-text">"{review.comment}"</p>
      <div className="testimonial-author">
        <div className="author-avatar">{review.patientName.charAt(0)}</div>
        <div className="author-info">
          <h4>{review.patientName}</h4>
          <span className="review-date">{new Date(review.date).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};

const TestimonialsList = ({ reviews = [] }) => {
  if (reviews.length === 0) return <p className="text-center text-light">No reviews yet.</p>;

  return (
    <div className="testimonials-grid">
      {reviews.map(review => (
        <TestimonialItem key={review.id} review={review} />
      ))}
    </div>
  );
};

export default TestimonialsList;
