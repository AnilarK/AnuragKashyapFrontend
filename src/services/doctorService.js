import api from './api';

export const getDoctorProfile = () => api.get('/doctor/profile');
export const getAchievements = () => api.get('/doctor/achievements');
export const getServices = () => api.get('/services');
