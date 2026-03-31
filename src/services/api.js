import axios from 'axios';

const DEFAULT_LOCAL_API_BASE_URL = 'http://localhost:8080/api';
const DEFAULT_PROD_API_BASE_URL = 'https://anuragkashyapbackend.onrender.com/api';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? DEFAULT_PROD_API_BASE_URL : DEFAULT_LOCAL_API_BASE_URL);

// Create a shared Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Request interceptor (useful for attaching tokens later)
api.interceptors.request.use(
  (config) => {
    // You can add headers here, e.g., Authorization: `Bearer ${token}`
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

export default api;
