// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // Make sure this matches your backend
  headers: {
    'Content-Type': 'application/json',
  },
});

// Function to login user
export const loginUser = async (userData) => {
  try {
    const response = await api.post('/auth/login', userData);
    return response.data; // If you only need the data
  } catch (error) {
    throw error.response?.data || error;
  }
};

export default api;
