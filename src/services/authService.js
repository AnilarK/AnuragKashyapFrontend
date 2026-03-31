import api from './api';

export const sendOtp = (email) => {
  return api.post('/auth/login/email/request-otp', { email });
};

export const verifyOtp = (email, otp) => {
  return api.post('/auth/login/email/verify-otp', { email, otp });
};

export const getGoogleAuthUrl = () => {
  return api.get('/auth/google/url');
};
