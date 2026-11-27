import { useState } from "react";
import { processBilling } from "../../api/billingApi";
import "./Billing.css";

const Billing = () => {
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    productNameOrBarcode: "",
    quantity: "",
    paymentMethod: "",
  });

  const [bill, setBill] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const shopId = localStorage.getItem("shopId");

    if (!shopId) {
      alert("Shop ID is missing. Please log in again.");
      return;
    }

    try {
      const billData = await processBilling({ ...formData, shopId });
      setBill(billData); // Store bill data for display
    } catch (error) {
      alert(`Error generating bill: ${error.response?.data?.error || error.message}`);
    }
  };

  const handlePrint = () => {
    const billContent = document.getElementById("bill-receipt").innerHTML;
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = billContent;
    window.print();
    document.body.innerHTML = originalContent;
  };

  return (
    <div>
      
      <form onSubmit={handleSubmit}>
      <h2>Billing</h2>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="customerPhone"
          placeholder="Customer Phone"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="productNameOrBarcode"
          placeholder="Product Name or Barcode"
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          onChange={handleChange}
          required
        />
        <select name="paymentMethod" onChange={handleChange} required>
          <option value="">Select Payment Method</option>
          <option value="cash">Cash</option>
          <option value="upi">UPI</option>
          <option value="card">Card</option>
        </select>
        <button type="submit">Generate Bill</button>
      </form>

      {bill && (
        <div id="bill-receipt">
          <h3>{bill.shopName || "Shop Name Not Available"}</h3>
          <p>Address: {bill.shopAddress || "Address Not Available"}</p>
          <hr />
          <p><strong>Bill Number:</strong> {bill.billNumber}</p>
          <p><strong>Customer Name:</strong> {bill.customerName}</p>       
          <hr />

          <h3>Products Purchased:</h3>
          <table border="1" width="100%">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {bill.products && bill.products.length > 0 ? (
                bill.products.map((product, index) => (
                  <tr key={index}>
                    <td>{product.name}</td>
                    <td>{product.quantity}</td>
                    <td>₹{product.price}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">No products available</td>
                </tr>
              )}
            </tbody>
          </table>

          <hr />
          <h3>Total Amount: ₹{bill.totalAmount}</h3>
          <h4>Payment Method: {bill.paymentMethod}</h4>
          <button onClick={handlePrint}>Print Bill</button>
        </div>
      )}
    </div>
  );
};

export default Billing;
