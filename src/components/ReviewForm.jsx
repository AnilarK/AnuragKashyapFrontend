import { useState } from 'react';
import { Star } from 'lucide-react';
import { postReview } from '../services/reviewService';
import './Forms.css';

const ReviewForm = () => {
  const [formData, setFormData] = useState({ patientName: '', rating: 5, comment: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: '', message: '' });

    try {
      await postReview(formData);
      setStatus({ type: 'success', message: 'Thank you! Your review has been submitted successfully.' });
      setFormData({ patientName: '', rating: 5, comment: '' });
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to submit review. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h3>Leave a Review</h3>
      {status.message && <div className={`alert alert-${status.type}`}>{status.message}</div>}
      <form onSubmit={handleSubmit} className="custom-form">
        <div className="form-group">
          <label htmlFor="patientName">Your Name</label>
          <input 
            type="text" 
            id="patientName"
            value={formData.patientName}
            onChange={(e) => setFormData({...formData, patientName: e.target.value})}
            required
            className="form-input"
            placeholder="John Doe"
          />
        </div>
        <div className="form-group">
          <label>Rating</label>
          <div className="rating-selector">
            {[1, 2, 3, 4, 5].map((star) => (
              <button 
                key={star} 
                type="button" 
                className="star-btn"
                onClick={() => setFormData({...formData, rating: star})}
              >
                <Star size={24} className={formData.rating >= star ? 'star-filled' : 'star-empty'} fill={formData.rating >= star ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="comment">Your Experience</label>
          <textarea 
            id="comment"
            value={formData.comment}
            onChange={(e) => setFormData({...formData, comment: e.target.value})}
            required
            className="form-input"
            rows="4"
            placeholder="Share your experience..."
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
          {isLoading ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
