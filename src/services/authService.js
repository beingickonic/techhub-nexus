import api from './api';

/**
 * Auth service — currently uses mock data.
 * When PHP backend is ready, these functions will call real API endpoints.
 */
const authService = {
  login: async (email, password) => {
    // Future: return api.post('/auth/login', { email, password });
    return { email, password };
  },

  register: async (userData) => {
    // Future: return api.post('/auth/register', userData);
    return userData;
  },

  logout: async () => {
    // Future: return api.post('/auth/logout');
    return true;
  },

  forgotPassword: async (email) => {
    // Future: return api.post('/auth/forgot-password', { email });
    return { success: true, message: 'Password reset link sent to your email' };
  },

  resetPassword: async (token, newPassword) => {
    // Future: return api.post('/auth/reset-password', { token, newPassword });
    return { success: true };
  },

  getProfile: async () => {
    // Future: return api.get('/auth/profile');
    const user = localStorage.getItem('nexus_user');
    return user ? JSON.parse(user) : null;
  },

  updateProfile: async (data) => {
    // Future: return api.put('/auth/profile', data);
    return data;
  },
};

export default authService;
