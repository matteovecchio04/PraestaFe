import api from './axios';

export const itemsApi = {
  getAll: (params) => api.get('/items', { params }),
  getById: (id) => api.get(`/items/${id}`),
  create: (data) => api.post('/items', data),
  update: (id, data) => api.put(`/items/${id}`, data),
  delete: (id) => api.delete(`/items/${id}`),
  getFeatured: () => api.get('/items/featured'),
  search: (query, filters) => api.get('/items/search', { params: { q: query, ...filters } }),
  getByCategory: (category) => api.get('/items', { params: { category } }),
  getByUser: (userId) => api.get(`/users/${userId}/items`),
};
