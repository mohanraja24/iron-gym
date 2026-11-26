import axios from 'axios';

// Centralized Axios API client configured for Iron District
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request interceptor: Automatically attach JWT token if user is authenticated
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('iron_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Extract user-friendly error messages & handle 401
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If token expired or invalid, clear stored auth so app updates cleanly
      if (localStorage.getItem('iron_token')) {
        localStorage.removeItem('iron_token');
        localStorage.removeItem('iron_user');
        // Let the AuthContext sync up or optionally reload
      }
    }
    return Promise.reject(error);
  }
);

export default API;

