import { useState, useEffect } from "react";
import { getProductsByShop, updateProductQuantity } from "../../api/productApi";
import "./UpdateProductQuantity.css"; // Import the CSS file

const UpdateProductQuantity = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const shopId = localStorage.getItem("shopId");
      if (!shopId) {
        alert("Shop ID is missing. Please log in again.");
        return;
      }
      const data = await getProductsByShop(shopId);
      setProducts(data);
    };

    fetchProducts();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selectedProduct) {
      alert("Please select a product to update.");
      return;
    }

    const shopId = localStorage.getItem("shopId");
    if (!shopId) {
      alert("Shop ID is missing. Please log in again.");
      return;
    }

    await updateProductQuantity(selectedProduct._id, { quantity, shopId });
    alert("Product quantity updated successfully");
  };

  return (
    <div className="update-quantity-container">
      <h2>Update Product Quantity</h2>
      <form onSubmit={handleUpdate} className="update-form">
        <label htmlFor="product-select">Select a Product:</label>
        <select id="product-select" onChange={(e) => setSelectedProduct(JSON.parse(e.target.value))} required>
          <option value="">Select a Product</option>
          {products.map((product) => (
            <option key={product._id} value={JSON.stringify(product)}>
              {product.name} (Current Quantity: {product.quantity})
            </option>
          ))}
        </select>

        <label htmlFor="quantity">New Quantity:</label>
        <input
          type="number"
          id="quantity"
          placeholder="Enter New Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />

        <button type="submit">Update Quantity</button>
      </form>
    </div>
  );
};

export default UpdateProductQuantity;
