import { useState, useEffect } from "react";
import { getProductsByShop, updateProduct } from "../../api/productApi";
import "./UpdateProduct.css"; // Import the CSS file

const UpdateProduct = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState({ name: "", barcode: "", quantity: "", price: "" });

  useEffect(() => {
    const fetchProducts = async () => {
      const shopId = localStorage.getItem("shopId");
      if (!shopId) {
        alert("Shop ID is missing. Please log in again.");
        return;
      }
      const response = await getProductsByShop(shopId);
      setProducts(response);
    };

    fetchProducts();
  }, []);

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setFormData({
      name: product.name,
      barcode: product.barcode,
      quantity: product.quantity,
      price: product.price,
    });
  };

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
    console.log("Updating product with data:", { id: selectedProduct._id, ...formData, shopId });
    try {
      await updateProduct(selectedProduct._id, { ...formData, shopId });
      alert("Product updated successfully");
    } catch (error) {
      console.error("Error updating product:", error.response?.data || error.message);
      alert(`Error: ${error.response?.data?.message || error.message}`);
    }
  };

  return (
    <div className="up-update-product-container">
      <h2>Update Product</h2>
      <div className="up-product-selection">
        <label htmlFor="up-product-select">Select a Product:</label>
        <select
          id="up-product-select"
          onChange={(e) => handleProductSelect(JSON.parse(e.target.value))}
          className="up-product-dropdown"
        >
          <option value="">Select a Product</option>
          {products.map((product) => (
            <option key={product._id} value={JSON.stringify(product)}>
              {product.name}
            </option>
          ))}
        </select>
      </div>

      {selectedProduct && (
        <form onSubmit={handleSubmit} className="up-update-form">
          <label htmlFor="name">Product Name:</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />

          <label htmlFor="barcode">Barcode:</label>
          <input type="text" id="barcode" name="barcode" value={formData.barcode} onChange={handleChange} required />

          <label htmlFor="quantity">Quantity:</label>
          <input type="number" id="quantity" name="quantity" value={formData.quantity} onChange={handleChange} required />

          <label htmlFor="price">Price:</label>
          <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} required />

          <button type="submit">Update Product</button>
        </form>
      )}
    </div>
  );
};

export default UpdateProduct;
