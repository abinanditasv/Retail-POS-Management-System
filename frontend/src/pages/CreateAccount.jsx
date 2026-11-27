import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { createUser } from "../api/userApi";
import "./CreateAccount.css";

const CreateAccount = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", phone: "", dob: "", role: "", shopId: "" });
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const role = params.get("role") || "cashier";

    const shopId = localStorage.getItem("shopId");
    if (!shopId) {
      alert("Shop ID missing! Please create or select a shop first.");
      navigate("/create-shop");
      return;
    }

    setFormData((prevData) => ({ ...prevData, role, shopId }));
  }, [location, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("📤 Sending form data:", formData);

    try {
      const response = await createUser(formData);
      console.log("API Response:", response);
      alert(`${formData.role} account created successfully`);
      navigate("/login");
    } catch (error) {
      console.error("Error creating user:", error);
      alert("Error creating account: " + error.message);
    }
  };

  return (
    <div className="cacc-container">
      <h2 className="cacc-title">Create {formData.role === "manager" ? "Manager" : "Cashier"} Account</h2>
      <form onSubmit={handleSubmit} className="cacc-form">
        <input className="cacc-input" type="text" name="name" placeholder="Name" onChange={handleChange} required />
        <input className="cacc-input" type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input className="cacc-input" type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <input className="cacc-input" type="text" name="phone" placeholder="Phone Number" onChange={handleChange} required />
        <input className="cacc-input" type="date" name="dob" onChange={handleChange} required />
        <button type="submit" className="cacc-button">Create {formData.role}</button>
      </form>
    </div>
  );
};

export default CreateAccount;
