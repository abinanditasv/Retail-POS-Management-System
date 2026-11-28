
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../api/userApi";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    shopId: "",
    role: ""
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const role = params.get("role");
    const shopId = localStorage.getItem("shopId");

    if (!shopId) {
      alert("No shop ID found! Please select a shop first.");
      navigate("/create-shop");
      return;
    }

    setFormData((prevData) => ({
      ...prevData,
      role,
      shopId
    }));
  }, [location, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser(formData);

      if (response.role === formData.role) {
        localStorage.setItem("userRole", response.role);

        if (response.role === "manager") {
          navigate("/dashboard");
        } else if (response.role === "cashier") {
          navigate("/billing");
        }
      } else {
        alert("Role mismatch! Please select the correct role.");
      }
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  return (
    <div className="rlog-container">
      <h2 className="rlog-title">
        {formData.role === "manager"
          ? "Manager Login"
          : "Cashier Login"}
      </h2>

      <form onSubmit={handleSubmit} className="rlog-form">
        <input
          className="rlog-input"
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          className="rlog-input"
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit" className="rlog-button">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
