import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
});

// Optionally add interceptors here

export default api;
