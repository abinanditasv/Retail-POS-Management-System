
import { useEffect, useMemo, useState } from "react";
import { getProductsByShop } from "../../api/productApi";
import { processBilling } from "../../api/billingApi";
import "./Billing.css";

const Billing = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [bill, setBill] = useState(null);

  const shopId = localStorage.getItem("shopId");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        if (!shopId) {
          setError("Shop ID is missing. Please log in again.");
          return;
        }

        const data = await getProductsByShop(shopId);
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Unable to load products");
      } finally {
        setLoadingProducts(false);
      }
    };

    loadProducts();
  }, [shopId]);

  const filteredProducts = useMemo(() => {
    const value = search.toLowerCase().trim();

    return products.filter(
      (product) =>
        product.name?.toLowerCase().includes(value) ||
        String(product.barcode || "").toLowerCase().includes(value)
    );
  }, [products, search]);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const addToCart = (product) => {
    setError("");
    setBill(null);

    if (product.quantity <= 0) {
      setError("This product is out of stock.");
      return;
    }

    setCart((previous) => {
      const existing = previous.find(
        (item) => item.productId === product._id
      );

      if (existing) {
        if (existing.quantity >= product.quantity) {
          setError(`Only ${product.quantity} units are available.`);
          return previous;
        }

        return previous.map((item) =>
          item.productId === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previous,
        {
          productId: product._id,
          name: product.name,
          price: Number(product.price),
          availableStock: Number(product.quantity),
          quantity: 1,
        },
      ];
    });
  };

  const updateQuantity = (productId, quantity) => {
    const item = cart.find(
      (product) => product.productId === productId
    );

    const newQuantity = Number(quantity);

    if (!item || !Number.isInteger(newQuantity) || newQuantity < 1) {
      return;
    }

    if (newQuantity > item.availableStock) {
      setError(`Only ${item.availableStock} units are available.`);
      return;
    }

    setError("");
    setBill(null);

    setCart((previous) =>
      previous.map((product) =>
        product.productId === productId
          ? { ...product, quantity: newQuantity }
          : product
      )
    );
  };

  const removeFromCart = (productId) => {
    setCart((previous) =>
      previous.filter((item) => item.productId !== productId)
    );

    setBill(null);
  };

  const generateBill = async (event) => {
    event.preventDefault();
    setError("");

    if (!shopId) {
      setError("Shop ID is missing. Please log in again.");
      return;
    }

    if (!customerName.trim() || !customerPhone.trim()) {
      setError("Enter customer name and phone number.");
      return;
    }

    if (cart.length === 0) {
      setError("Please add at least one product.");
      return;
    }

    try {
      setGenerating(true);

      const response = await processBilling({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        shopId,
        paymentMethod,
        products: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      });

      setBill(response);
      setCart([]);
      setCustomerName("");
      setCustomerPhone("");
      setSearch("");

      const updatedProducts = await getProductsByShop(shopId);
      setProducts(updatedProducts);
    } catch (err) {
      setError(err.message || "Bill generation failed.");
    } finally {
      setGenerating(false);
    }
  };

  const printReceipt = () => {
    window.print();
  };

  return (
    <div className="billing-page">

      {/* HEADER */}
      <header className="billing-header">
        <div className="billing-heading-content">
          <span className="billing-eyebrow">RETAIL MANAGEMENT SYSTEM</span>
          <h1>Billing Counter</h1>
          <p>Manage products, create bills and complete customer purchases.</p>
        </div>

        <div className="billing-header-right">
          <div className="billing-live-status">
            <span className="status-dot"></span>
            POS ACTIVE
          </div>
          <div className="billing-header-icon">🧾</div>
        </div>
      </header>

      {/* SUMMARY CARDS */}
      <div className="billing-stats">
        <div className="billing-stat-card">
          <div className="stat-icon blue-icon">📦</div>
          <div>
            <span>Available Products</span>
            <h3>{products.length}</h3>
          </div>
        </div>

        <div className="billing-stat-card">
          <div className="stat-icon purple-icon">🛒</div>
          <div>
            <span>Cart Items</span>
            <h3>{totalQuantity}</h3>
          </div>
        </div>

        <div className="billing-stat-card">
          <div className="stat-icon green-icon">₹</div>
          <div>
            <span>Current Total</span>
            <h3>₹{total.toFixed(2)}</h3>
          </div>
        </div>
      </div>

      {error && (
        <div className="billing-error">
          <span>⚠</span>
          {error}
          <button type="button" onClick={() => setError("")}>×</button>
        </div>
      )}

      {/* MAIN LAYOUT */}
      <div className="billing-layout">

        {/* PRODUCT AREA */}
        <section className="billing-products">

          <div className="section-heading">
            <div>
              <span className="section-eyebrow">INVENTORY</span>
              <h2>Choose Products</h2>
              <p>Select products to add them to your cart.</p>
            </div>

            <span className="product-count">
              {filteredProducts.length} Products
            </span>
          </div>

          <div className="billing-search-wrapper">
            <span className="search-icon">⌕</span>
            <input
              className="billing-search"
              type="text"
              placeholder="Search product name or barcode..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="search-shortcut">SEARCH</span>
          </div>

          {loadingProducts ? (
            <div className="billing-loading">
              <div className="loading-spinner"></div>
              <p>Loading products...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-products">
              <span>📦</span>
              <h3>No products found</h3>
              <p>Try searching with another product name or barcode.</p>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article
                  className="billing-product-card"
                  key={product._id}
                >
                  <div className="product-card-top">
                    <div className="product-icon">📦</div>

                    <span
                      className={
                        Number(product.quantity) > 0
                          ? "stock-badge"
                          : "stock-badge out-of-stock"
                      }
                    >
                      {Number(product.quantity) > 0
                        ? "● In Stock"
                        : "● Out of Stock"}
                    </span>
                  </div>

                  <div className="product-card-details">
                    <h3>{product.name}</h3>
                    <p className="product-barcode">
                      Barcode: {product.barcode || "N/A"}
                    </p>
                  </div>

                  <div className="product-card-bottom">
                    <div>
                      <span className="price-label">Selling Price</span>
                      <h4>₹{Number(product.price).toFixed(2)}</h4>
                      <p className="product-stock">
                        {product.quantity} units available
                      </p>
                    </div>

                    <button
                      type="button"
                      className="add-product-btn"
                      onClick={() => addToCart(product)}
                      disabled={product.quantity <= 0}
                    >
                      + Add
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* CHECKOUT AREA */}
        <aside className="billing-cart">

          <div className="cart-heading">
            <div>
              <span className="section-eyebrow">YOUR ORDER</span>
              <h2>Shopping Cart</h2>
            </div>
            <span className="cart-count">{cart.length}</span>
          </div>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add products from the inventory to start a new bill.</p>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.productId}>
                  <div className="cart-item-icon">📦</div>

                  <div className="cart-item-info">
                    <strong>{item.name}</strong>
                    <small>₹{item.price.toFixed(2)} each</small>
                    <div className="quantity-control">
                      <span>Qty</span>
                      <input
                        type="number"
                        min="1"
                        max={item.availableStock}
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.productId, e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="cart-item-end">
                    <strong>
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </strong>
                    <button
                      type="button"
                      className="remove-item"
                      onClick={() => removeFromCart(item.productId)}
                      aria-label={`Remove ${item.name}`}
                      title="Remove product"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TOTAL */}
          <div className="billing-total">
            <div>
              <span>Subtotal</span>
              <small>{totalQuantity} total units</small>
            </div>
            <strong>₹{total.toFixed(2)}</strong>
          </div>

          {/* CUSTOMER FORM */}
          <form onSubmit={generateBill} className="customer-form">
            <div className="checkout-title">
              <span className="section-eyebrow">PAYMENT</span>
              <h3>Customer Details</h3>
            </div>

            <label htmlFor="customer-name">Customer Name</label>
            <input
              id="customer-name"
              type="text"
              placeholder="Enter customer name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
            />

            <label htmlFor="customer-phone">Phone Number</label>
            <input
              id="customer-phone"
              type="tel"
              placeholder="Enter phone number"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              required
            />

            <label htmlFor="payment-method">Payment Method</label>
            <select
              id="payment-method"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
            </select>

            <button
              type="submit"
              className="generate-bill-btn"
              disabled={generating || cart.length === 0}
            >
              {generating ? "Generating Bill..." : "Generate Bill  →"}
            </button>

            <p className="secure-checkout">
              🔒 Secure billing • Stock updates automatically
            </p>
          </form>
        </aside>
      </div>

      {/* RECEIPT */}
      {bill && (
        <div className="receipt-section">
          <div className="receipt-actions">
            <div>
              <span className="section-eyebrow">TRANSACTION COMPLETE</span>
              <h2>✓ Bill Generated Successfully!</h2>
            </div>

            <button type="button" onClick={printReceipt}>
              🖨 Print Receipt
            </button>
          </div>

          <div className="receipt" id="print-receipt">
            <div className="receipt-shop-header">
              <h1>{bill.shopName || "Retail Store"}</h1>
              <p className="receipt-shop-address">
                {bill.shopAddress || "Shop Address"}
              </p>
              <div className="receipt-divider"></div>
              <h2>SALES RECEIPT</h2>
            </div>

            <div className="receipt-info">
              <div>
                <span>Bill Number</span>
                <strong>{bill.billNumber}</strong>
              </div>
              <div>
                <span>Date & Time</span>
                <strong>{new Date(bill.createdAt).toLocaleString()}</strong>
              </div>
              <div>
                <span>Customer Name</span>
                <strong>{bill.customerName}</strong>
              </div>
              <div>
                <span>Phone Number</span>
                <strong>{bill.customerPhone}</strong>
              </div>
            </div>

            <div className="receipt-table-wrapper">
              <table className="receipt-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {bill.products.map((item, index) => (
                    <tr key={index}>
                      <td>{item.name}</td>
                      <td>{item.quantity}</td>
                      <td>₹{Number(item.price).toFixed(2)}</td>
                      <td>
                        ₹{(
                          Number(item.price) * Number(item.quantity)
                        ).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="receipt-total">
              <span>Total Amount</span>
              <strong>₹{Number(bill.totalAmount).toFixed(2)}</strong>
            </div>

            <div className="receipt-payment">
              <span>Payment Method:</span>
              <strong>{bill.paymentMethod}</strong>
            </div>

            <div className="receipt-footer">
              <h3>Thank You for Shopping!</h3>
              <p>Visit Again</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;
