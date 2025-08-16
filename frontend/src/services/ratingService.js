import api from './api';

const ratingService = {
  getAll: async (params = {}) => {
    const response = await api.get('/ratings', { params });
    return response.data;
  },

  getByStore: async (storeId) => {
    const response = await api.get(`/stores/${storeId}/ratings`);
    return response.data;
  },

  getByUser: async (userId) => {
    const response = await api.get(`/users/${userId}/ratings`);
    return response.data;
  },

  create: async (storeId, ratingData) => {
    const response = await api.post(`/stores/${storeId}/ratings`, ratingData);
    return response.data;
  },

  update: async (id, ratingData) => {
    const response = await api.put(`/ratings/${id}`, ratingData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/ratings/${id}`);
    return response.data;
  }
};

export default ratingService;