import api from './axios';

export const usersApi = {
  getById: (id) => api.get(`/users/${id}`),
  updateProfile: (data) => api.put('/users/me', data),
  uploadAvatar: (formData) => api.post('/users/me/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getReviews: (userId) => api.get(`/users/${userId}/reviews`),
};
