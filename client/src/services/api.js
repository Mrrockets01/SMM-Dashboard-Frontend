import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
});

// Request interceptor to add the JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login if unauthorized
      localStorage.removeItem('token');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const loginUser = async (email, password) => {
  const res = await api.post('/auth/login', { email, password });
  return res.data;
};

export const registerUser = async (email, password) => {
  const res = await api.post('/auth/register', { email, password });
  return res.data;
};

export const getDashboardData = async () => {
  const res = await api.get('/user/dashboard');
  return res.data;
};

export const getCategories = async () => {
  const res = await api.get('/categories');
  return res.data;
};

export const getServices = async () => {
  const res = await api.get('/services');
  return res.data;
};

export const getOrders = async () => {
  const res = await api.get('/orders');
  return res.data;
};

export const createOrder = async (orderData) => {
  const res = await api.post('/orders', orderData);
  return res.data;
};

export const addFunds = async (amount) => {
  const res = await api.post('/user/add-funds', { amount });
  return res.data;
};

export default api;
