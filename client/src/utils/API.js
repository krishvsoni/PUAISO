import axios from 'axios';

const BASE_URL = 'http://localhost:3000'; 

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const getToken = () => localStorage.getItem('token');

export const get = (endpoint, config = {}) => {
  return api.get(endpoint, {
    ...config,
    headers: {
      ...config.headers,
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

export const post = (endpoint, data, config = {}) => {
  return api.post(endpoint, data, {
    ...config,
    headers: {
      ...config.headers,
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

export const put = (endpoint, data, config = {}) => {
  return api.put(endpoint, data, {
    ...config,
    headers: {
      ...config.headers,
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

export const del = (endpoint, config = {}) => {
  return api.delete(endpoint, {
    ...config,
    headers: {
      ...config.headers,
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

export default api;
