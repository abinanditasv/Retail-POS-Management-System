
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/shop';

export const createShop = async (shopData) => {
  const response = await axios.post(`${API_URL}/create`, shopData);

  if (response.data.shopId) {
    localStorage.setItem('shopId', response.data.shopId);
  }

  return response.data;
};

export const loginShop = async (loginData) => {
  const response = await axios.post(`${API_URL}/login`, loginData);

  if (response.data.shopId) {
    localStorage.setItem('shopId', response.data.shopId);
  }

  if (response.data.token) {
    localStorage.setItem('authToken', response.data.token);
  }

  return response.data;
};
