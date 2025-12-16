import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const submitReview = async (rating, reviewText) => {
  const response = await api.post('/reviews', {
    rating,
    reviewText,
  });
  return response.data;
};

export const getReviews = async () => {
  const response = await api.get('/reviews');
  return response.data;
};

export const getAnalytics = async () => {
  const response = await api.get('/reviews/analytics');
  return response.data;
};

export default api;

