
import { useState, useEffect } from "react";
import {
  getSalesReport,
  getShopDetails,
} from "../../api/salesApi";
import "./SalesReport.css";

const SalesReport = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [report, setReport] = useState([]);
  const [shopDetails, setShopDetails] = useState({
    name: "Loading Shop...",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [reportFetched, setReportFetched] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch shop details
  useEffect(() => {
    const fetchShopDetails = async () => {
      const shopId = localStorage.getItem("shopId");

      if (!shopId) {
        setShopDetails({
          name: "Unknown Shop",
          address: "Shop ID missing",
        });
        return;
      }

      try {
        const data = await getShopDetails(shopId);

        const shop = data.shop || data;

        setShopDetails({
          name: shop.shopName || shop.name || "Unknown Shop",
          address: shop.address || "Unknown Address",
        });
      } catch (error) {
        console.error("Shop details error:", error);
      }
    };

    fetchShopDetails();
  }, []);

  // Fetch sales report
  const handleSubmit = async (e) => {
    e.preventDefault();

    const shopId = localStorage.getItem("shopId");

    if (!shopId) {
      alert("Shop ID is missing. Please log in again.");
      return;
    }

    if (!fromDate || !toDate) {
      alert("Please select both dates.");
      return;
    }

    if (fromDate > toDate) {
      alert("From date cannot be later than To date.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setReport([]);
    setReportFetched(false);

    try {
      console.log("Sales Report Request:", {
        fromDate,
        toDate,
        shopId,
      });

      const response = await getSalesReport(
        fromDate,
        toDate,
        shopId
      );

      console.log("Sales Report Data:", response);

      // Support both array and wrapped API responses
      const salesData = Array.isArray(response)
        ? response
        : response?.sales || response?.data || [];

      setReport(salesData);
      setReportFetched(true);
    } catch (error) {
      console.error("Sales Report Error:", error);
      setErrorMessage(error.message || "Failed to fetch sales report.");
    } finally {
      setLoading(false);
    }
  };

  // Calculate total sales
  const totalSales = report.reduce(
    (sum, entry) => sum + Number(entry.totalAmount || 0),
    0
  );

  // Calculate total quantity sold
  const totalQuantity = report.reduce(
    (sum, entry) =>
      sum +
      (entry.products || []).reduce(
        (quantity, product) =>
          quantity + Number(product.quantity || 0),
        0
      ),
    0
  );

  return (
    <div className="sales-report-container">
      <h2>Sales Report</h2>

      <form onSubmit={handleSubmit} className="sales-form">
        <label>
          From Date:
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            required
          />
        </label>

        <label>
          To Date:
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Get Report"}
        </button>
      </form>

      {errorMessage && (
        <p className="no-data">{errorMessage}</p>
      )}

      <div className="report-section">
        <div className="report-header">
          <h3>{shopDetails.name}</h3>
          <p>{shopDetails.address}</p>
          <p>
            **Report Period:** {fromDate || "-"} to {toDate || "-"}
          </p>
        </div>

        {loading ? (
          <p className="no-data">Loading sales report...</p>
        ) : report.length > 0 ? (
          <>
            <div className="sales-summary">
              <div>
                <h4>Total Bills</h4>
                <p>{report.length}</p>
              </div>

              <div>
                <h4>Total Quantity Sold</h4>
                <p>{totalQuantity}</p>
              </div>

              <div>
                <h4>Total Sales</h4>
                <p>
                  ₹{totalSales.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Customer Name</th>
                    <th>Mobile No</th>
                    <th>Products</th>
                    <th>Quantity</th>
                    <th>Total Amount</th>
                    <th>Payment</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {report.map((entry, index) => (
                    <tr key={entry._id || index}>
                      <td>{index + 1}</td>

                      <td>
                        {entry.customerName || "Walk-in Customer"}
                      </td>

                      <td>
                        {entry.customerPhone || "-"}
                      </td>

                      <td>
                        {entry.products
                          ?.map((p) => p.name || "Unknown")
                          .join(", ") || "-"}
                      </td>

                      <td>
                        {entry.products
                          ?.map((p) => p.quantity || 0)
                          .join(", ") || "0"}
                      </td>

                      <td>
                        ₹{Number(entry.totalAmount || 0).toFixed(2)}
                      </td>

                      <td>
                        {entry.paymentMethod || "-"}
                      </td>

                      <td>
                        {entry.createdAt
                          ? new Date(entry.createdAt).toLocaleDateString()
                          : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          reportFetched && (
            <p className="no-data">
              No sales data found for the selected date range.
            </p>
          )
        )}
      </div>
    </div>
  );
};

export default SalesReport;
