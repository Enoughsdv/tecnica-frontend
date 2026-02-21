import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
    response => response,
    error => {
        return Promise.reject(new Error(error.response?.data?.message || 'An error occurred while processing the request.'));
    }
);

export default api;