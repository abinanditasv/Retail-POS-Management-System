import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RoleSelection.css"; // Uses rsec- prefixed classes

const RoleSelection = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("cashier"); 
  const shopId = localStorage.getItem("shopId"); 

  const handleLogin = () => {
    navigate(`/login?role=${role}`);
  };

  const handleCreateAccount = () => {
    if (!shopId) {
      alert("Shop ID is missing. Please ensure you are registered.");
    } else {
      navigate(`/create-account?role=${role}&shopId=${shopId}`);
    }
  };

  return (
    <div className="rsec-container">
      <h2 className="rsec-title">Select Role</h2>

      
      <select
        className="rsec-dropdown"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="cashier">Cashier</option>
        <option value="manager">Manager</option>
      </select>

      <div className="rsec-button-container">
        <button className="rsec-login-button" onClick={handleLogin}>
          Login as {role}
        </button>
        <button className="rsec-create-button" onClick={handleCreateAccount}>
          Create {role} Account
        </button>
      </div>
    </div>
  );
};

export default RoleSelection;
