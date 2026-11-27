import axios from "axios";

const API_URL = "https://retailposbackend.onrender.com/api/billing";

export const processBilling = async (billingData) => {
  try {
    console.log("Sending billing data:", billingData); // Debugging
    const response = await axios.post(`${API_URL}/process`, billingData, { withCredentials: true });
    console.log("Billing API Response:", response.data); // Debugging
    return response.data;
  } catch (error) {
    console.error("Billing API Error:", error.response?.data || error.message);
    throw error;
  }
};
