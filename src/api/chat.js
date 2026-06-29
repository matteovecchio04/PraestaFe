import api from './axios';

export const chatApi = {
  getConversations: () => api.get('/chat/conversations'),
  getMessages: (conversationId) => api.get(`/chat/conversations/${conversationId}/messages`),
  sendMessage: (conversationId, data) => api.post(`/chat/conversations/${conversationId}/messages`, data),
  startConversation: (data) => api.post('/chat/conversations', data),
  markRead: (conversationId) => api.patch(`/chat/conversations/${conversationId}/read`),
};
