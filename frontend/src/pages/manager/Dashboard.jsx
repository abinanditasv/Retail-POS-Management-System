import { Link } from "react-router-dom";
import "./Dashboard.css"; // Import the CSS file

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Manager Dashboard</h2>
      <ul className="dashboard-list">
        <li><Link to="/manager/add-product" className="dashboard-link">Add Product</Link></li>
        <li><Link to="/manager/update-product" className="dashboard-link">Update Product</Link></li>
        <li><Link to="/manager/update-product-quantity" className="dashboard-link">Update Product Quantity</Link></li>
        <li><Link to="/manager/delete-product" className="dashboard-link">Delete Product</Link></li>
        <li><Link to="/manager/sales-report" className="dashboard-link">Sales Report</Link></li>
      </ul>
    </div>
  );
};

export default Dashboard;
