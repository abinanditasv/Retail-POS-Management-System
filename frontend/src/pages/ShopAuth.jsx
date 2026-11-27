import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createShop, loginShop } from "../api/shopApi";
import "./ShopAuth.css";

const ShopAuth = ({ isLogin, setShopName }) => {
  const [formData, setFormData] = useState({
    shopName: "",
    ownerName: "",
    phone: "",
    email: "",
    password: "",
    address: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const response = await loginShop({ email: formData.email, password: formData.password });
        setShopName(response.shopName);
      } else {
        const response = await createShop(formData);
        setShopName(response.shopName);
        if (response.shopId) {
          localStorage.setItem("shopId", response.shopId);
        }
      }
      navigate("/role-selection");
    } catch (error) {
      alert("Error: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="slog-wrapper">
      <div className="slog-container">
        <h2 className="slog-title">{isLogin ? "Login to Existing Shop" : "Create New Shop"}</h2>
        <form onSubmit={handleSubmit} className="slog-form">
          {!isLogin && (
            <>
              <input className="slog-input" type="text" name="shopName" placeholder="Shop Name" onChange={handleChange} required />
              <input className="slog-input" type="text" name="ownerName" placeholder="Owner Name" onChange={handleChange} required />
              <input className="slog-input" type="text" name="phone" placeholder="Phone Number" onChange={handleChange} required />
              <input className="slog-input" type="text" name="address" placeholder="Address" onChange={handleChange} required />
            </>
          )}
          <input className="slog-input" type="email" name="email" placeholder="Email" onChange={handleChange} required />
          <input className="slog-input" type="password" name="password" placeholder="Password" onChange={handleChange} required />
          <button type="submit" className="slog-button">{isLogin ? "Login" : "Create Shop"}</button>
        </form>
      </div>
    </div>
  );
};

export default ShopAuth;
