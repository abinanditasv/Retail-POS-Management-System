import { useState, useEffect, useRef } from "react";
import { getSalesReport, getShopDetails } from "../../api/salesApi";
import "./SalesReport.css"; 

const SalesReport = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [report, setReport] = useState([]);
  const [shopDetails, setShopDetails] = useState({ name: "Unknown Shop", address: "Unknown Address" });
  const reportRef = useRef(null);

  useEffect(() => {
    const shopId = localStorage.getItem("shopId");
    if (!shopId) return;

    const fetchShopDetails = async () => {
      const data = await getShopDetails(shopId);
      setShopDetails(data);
    };

    fetchShopDetails();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const shopId = localStorage.getItem("shopId");
    if (!shopId) {
      alert("Shop ID is missing. Please log in again.");
      return;
    }

    console.log("Fetching sales report with:", { fromDate, toDate, shopId });

    try {
      const response = await getSalesReport(fromDate, toDate, shopId);
      console.log("Sales report response:", response);
      setReport(response);
    } catch (error) {
      console.error("Error fetching report:", error.response?.data || error.message);
      alert("Failed to fetch sales report.");
    }
  };

  return (
    <div className="sales-report-container">
      <h2>Sales Report</h2>
      <form onSubmit={handleSubmit} className="sales-form">
        <label>
          From:
          <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} required />
        </label>
        <label>
          To:
          <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} required />
        </label>
        <button type="submit">Get Report</button>
      </form>

      <div ref={reportRef} className="report-section">
        <h3>{shopDetails.name}</h3>
        <p>{shopDetails.address}</p>
        <p>From: {fromDate} To: {toDate}</p>

        {report.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Mobile No</th>
                <th>Products</th>
                <th>Quantity</th>
                <th>Total Amount</th>
              </tr>
            </thead>
            <tbody>
              {report.map((entry, index) => (
                <tr key={index}>
                  <td>{entry.customerName}</td>
                  <td>{entry.customerPhone}</td>
                  <td>{entry.products?.map((p) => p.name || "Unknown").join(", ")}</td>
                  <td>{entry.products?.map((p) => p.quantity || 0).join(", ")}</td>
                  <td>₹{entry.totalAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-data">No sales data found for this period.</p>
        )}
      </div>
    </div>
  );
};

export default SalesReport;
