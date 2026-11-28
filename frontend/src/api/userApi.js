
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/users';

export const createUser = async (userData) => {
  try {
    const token = localStorage.getItem('authToken');

    if (!userData.shopId || userData.shopId.length !== 24) {
      throw new Error('Invalid shopId format. It must be a 24-character ID.');
    }

    const response = await axios.post(
      `${API_URL}/create`,
      userData,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.message ||
      'Error creating user'
    );
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(
      `${API_URL}/login`,
      credentials
    );

    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
    }

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.message ||
      'Error logging in'
    );
  }
};
