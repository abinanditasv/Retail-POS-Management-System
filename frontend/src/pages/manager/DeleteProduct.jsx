import { useState, useEffect } from "react";
import { getProductsByShop, deleteProduct } from "../../api/productApi";
import "./DeleteProduct.css"; // Import the CSS file

const DeleteProduct = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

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

  const handleDelete = async () => {
    if (!selectedProduct) {
      alert("Please select a product to delete.");
      return;
    }

    const shopId = localStorage.getItem("shopId");
    if (!shopId) {
      alert("Shop ID is missing. Please log in again.");
      return;
    }

    try {
      await deleteProduct(selectedProduct._id, shopId);
      alert("Product deleted successfully");
      setProducts(products.filter((p) => p._id !== selectedProduct._id)); // Remove from UI
      setSelectedProduct(null); // Reset selection
    } catch (error) {
      alert(`Error: ${error.response?.data?.message || error.message}`);
    }
  };

  return (
    <div className="delete-product-container">
      <h2 className="delete-product-title">Delete Product</h2>
      <select className="product-select" onChange={(e) => setSelectedProduct(JSON.parse(e.target.value))} required>
        <option value="">Select a Product</option>
        {products.map((product) => (
          <option key={product._id} value={JSON.stringify(product)}>
            {product.name} (Quantity: {product.quantity})
          </option>
        ))}
      </select>
      <button className="delete-btn" onClick={handleDelete}>Delete Product</button>
    </div>
  );
};

export default DeleteProduct;
