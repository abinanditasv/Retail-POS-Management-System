
import axios from "axios";

// Local backend API URL
const API_URL = "http://localhost:5000/api/sales";
const SHOP_API_URL = "http://localhost:5000/api/shop";

// Fetch Sales Report
export const getSalesReport = async (fromDate, toDate, shopId) => {
  try {
    console.log("Fetching sales report with:", {
      fromDate,
      toDate,
      shopId,
    });

    const response = await axios.get(`${API_URL}/report`, {
      params: {
        from: fromDate,
        to: toDate,
        shopId: shopId,
      },
    });

    console.log("Sales Report Response:", response.data);

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching sales report:",
      error.response?.data || error.message
    );

    throw new Error(
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch sales report"
    );
  }
};

// Fetch Shop Details
export const getShopDetails = async (shopId) => {
  try {
    const response = await axios.get(
      `${SHOP_API_URL}/${shopId}`
    );

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching shop details:",
      error.response?.data || error.message
    );

    return {
      name: "Unknown Shop",
      address: "Unknown Address",
    };
  }
};
