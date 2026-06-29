import api from './axios';

export const requestsApi = {
  create: (data) => api.post('/requests', data),
  getById: (id) => api.get(`/requests/${id}`),
  getMyRequests: () => api.get('/requests/mine'),
  getMyLoans: () => api.get('/requests/loans'),
  accept: (id) => api.patch(`/requests/${id}/accept`),
  reject: (id) => api.patch(`/requests/${id}/reject`),
  cancel: (id) => api.patch(`/requests/${id}/cancel`),
  complete: (id) => api.patch(`/requests/${id}/complete`),
};
