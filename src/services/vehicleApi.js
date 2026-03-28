// src/services/vehicleApi.js
import api from './api';

export const getVehicles = async () => {
  const response = await api.get('/api/vehicle-service/vehicle');
  return response.data;
};

export const getVehicleById = async (id) => {
  const response = await api.get(`/api/vehicle-service/vehicle/${id}`);
  return response.data;
};

export const createVehicle = async (vehicleData) => {
  const response = await api.post('/api/vehicle-service/vehicle', vehicleData);
  return response.data;
};

export const updateVehicle = async (id, vehicleData) => {
  const response = await api.put(`/api/vehicle-service/vehicle/${id}`, vehicleData);
  return response.data;
};

export const deleteVehicle = async (id) => {
  const response = await api.delete(`/api/vehicle-service/vehicle/${id}`);
  return response.data;
};