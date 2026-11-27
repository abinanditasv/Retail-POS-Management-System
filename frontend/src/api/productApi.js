
import axios from 'axios';

// Local backend API URL
const API_URL = 'http://localhost:5000/api/products';

// Add Product
export const addProduct = async (productData) => {
  try {
    const response = await axios.post(`${API_URL}/add`, productData);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || error.message || 'Error adding product'
    );
  }
};

// Fetch Products by Shop
export const getProductsByShop = async (shopId) => {
  try {
    const response = await axios.get(`${API_URL}/shop/${shopId}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || error.message || 'Error fetching products'
    );
  }
};

// Update Product
export const updateProduct = async (id, productData) => {
  try {
    const response = await axios.put(`${API_URL}/update/${id}`, productData);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || error.message || 'Error updating product'
    );
  }
};

// Update Product Quantity
export const updateProductQuantity = async (id, productData) => {
  try {
    const response = await axios.put(
      `${API_URL}/update-quantity/${id}`,
      productData
    );
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || error.message || 'Error updating quantity'
    );
  }
};

// Delete Product
export const deleteProduct = async (id, shopId) => {
  try {
    const response = await axios.delete(`${API_URL}/delete/${id}`, {
      data: { shopId }
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || error.message || 'Error deleting product'
    );
  }
};
