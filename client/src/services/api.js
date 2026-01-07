import axios from 'axios';

const API_URL = '/api';

export const loginUser = async (email, password) => {
  const res = await axios.post(`${API_URL}/auth/login`, { email, password });
  return res.data;
};

export const getDashboardData = async (token) => {
  const res = await axios.get(`${API_URL}/user/dashboard`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
