import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor — attach lang header
api.interceptors.request.use((config) => {
  const lang = localStorage.getItem('plant-hub-lang') || 'en';
  config.headers['Accept-Language'] = lang;
  return config;
});

// Response interceptor — unwrap data
api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message = err.response?.data?.message || err.message || 'Network error';
    return Promise.reject(new Error(message));
  }
);

export default api;
