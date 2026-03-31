import api from './api';

export const submitContact = (contactData) => api.post('/contact', contactData);
