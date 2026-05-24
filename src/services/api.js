import axios from 'axios';
import { API_BASE_URL } from '@/utils/constants';

/**
 * Axios instance pre-configured for the Nexus TechHub API.
 * When the PHP backend is ready, all API calls go through this instance.
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor — attach auth token
api.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem('nexus_user');
    if (user) {
      // When PHP backend is ready, this will use a real JWT token
      config.headers.Authorization = `Bearer mock-token-${JSON.parse(user).id}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // Unauthorized — clear session and redirect to login
          localStorage.removeItem('nexus_user');
          window.location.href = '/login';
          break;
        case 403:
          console.error('Access forbidden');
          break;
        case 500:
          console.error('Server error');
          break;
        default:
          break;
      }
    }
    return Promise.reject(error);
  }
);

export default api;
