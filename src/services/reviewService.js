import api from './api';

export const getReviews = () => api.get('/reviews');
export const postReview = (reviewData) => api.post('/reviews', reviewData);
