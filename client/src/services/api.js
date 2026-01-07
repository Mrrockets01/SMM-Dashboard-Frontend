import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
});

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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

/** @typedef {import('../../../shared/schema').Category} Category */
/** @typedef {import('../../../shared/schema').Service} Service */
/** @typedef {import('../../../shared/schema').Order} Order */
/** @typedef {import('../../../shared/schema').User} User */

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
