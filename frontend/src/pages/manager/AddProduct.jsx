import { useState } from "react";
import { addProduct } from "../../api/productApi";
import "./AddProduct.css"; // Import the CSS file

const AddProduct = () => {
  const [formData, setFormData] = useState({ name: "", barcode: "", quantity: "", price: "" });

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
      await addProduct({ ...formData, shopId });
      alert("Product added successfully");
      setFormData({ name: "", barcode: "", quantity: "", price: "" });
    } catch (error) {
      alert(`Error: ${error.response?.data?.message || error.message}`);
    }
  };

  return (
    <div className="add-product-container">
      <h2 className="add-product-title">Add Product</h2>
      <form className="add-product-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Product Name" value={formData.name} onChange={handleChange} required />
        <input type="text" name="barcode" placeholder="Barcode" value={formData.barcode} onChange={handleChange} required />
        <input type="number" name="quantity" placeholder="Quantity" value={formData.quantity} onChange={handleChange} required />
        <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />
        <button type="submit" className="submit-btn">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
