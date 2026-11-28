
import axios from "axios";

const API_URL = "http://localhost:5000/api/billing";

export const processBilling = async (billingData) => {
  try {
    console.log(
      "========== BILLING REQUEST ==========\n" +
      JSON.stringify(billingData, null, 2)
    );

    const token = localStorage.getItem("authToken");

    const response = await axios.post(
      `${API_URL}/process`,
      billingData,
      {
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      }
    );

    console.log(
      "========== BILLING SUCCESS ==========\n" +
      JSON.stringify(response.data, null, 2)
    );

    return response.data;

  } catch (error) {
    console.error("========== BILLING FAILED ==========");
    console.error("Status:", error.response?.status);
    console.error(
      "Backend response:",
      JSON.stringify(error.response?.data, null, 2)
    );
    console.error("Error:", error.message);

    throw new Error(
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Unable to generate bill"
    );
  }
};

