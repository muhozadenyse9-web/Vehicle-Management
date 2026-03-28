// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: '/api/vehicle-service/vehicle', 
});

// Optionally, add interceptors if needed

export default api;