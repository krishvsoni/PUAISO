import axios from 'axios';

const BASE_URL = 'http://localhost:3000'; 

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const get = (endpoint, config = {}) => {
  return api.get(endpoint, config);
};

export const post = (endpoint, data, config = {}) => {
  return api.post(endpoint, data, config);
};

export const put = (endpoint, data, config = {}) => {
  return api.put(endpoint, data, config);
};

export const del = (endpoint, config = {}) => {
  return api.delete(endpoint, config);
};

export default api;
