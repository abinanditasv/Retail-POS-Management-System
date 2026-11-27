import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import ShopAuth from './pages/ShopAuth.jsx';
import RoleSelection from './pages/RoleSelection.jsx';
import Login from './pages/Login.jsx';
import CreateAccount from './pages/CreateAccount.jsx';
import Dashboard from './pages/manager/Dashboard.jsx';
import AddProduct from './pages/manager/AddProduct.jsx';
import DeleteProduct from './pages/manager/DeleteProduct.jsx';
import UpdateProduct from './pages/manager/UpdateProduct.jsx';
import UpdateProductQuantity from './pages/manager/UpdateProductQuantity.jsx';
import Billing from './pages/cashier/Billing.jsx';
import SalesReport from './pages/manager/SalesReport.jsx';
import Navbar from './pages/Navbar.jsx';
import './App.css';

function App() {
  const [shopName, setShopName] = useState(''); 
  const location = useLocation();

  useEffect(() => {
    // Retrieve shopName from localStorage on app load
    const storedShopName = localStorage.getItem('shopName');
    if (storedShopName) {
      setShopName(storedShopName);
    }
  }, []);

  const handleSetShopName = (name) => {
    setShopName(name);
    localStorage.setItem('shopName', name); // Store shopName in localStorage
  };

  const renderShopAuth = () => {
    const params = new URLSearchParams(location.search);
    const isLogin = params.get('isLogin') === 'true';
    return <ShopAuth isLogin={isLogin} setShopName={handleSetShopName} />;
  };

  return (
    <div>
       {shopName && <Navbar shopName={shopName} setShopName={handleSetShopName} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop-auth" element={renderShopAuth()} />
        <Route path="/role-selection" element={<RoleSelection />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/manager/add-product" element={<AddProduct />} />
        <Route path="/manager/delete-product" element={<DeleteProduct />} />
        <Route path="/manager/update-product" element={<UpdateProduct shopName={shopName} />} />
        <Route path="/manager/update-product-quantity" element={<UpdateProductQuantity />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/manager/sales-report" element={<SalesReport />} />
      </Routes>
    </div>
  );
}

export default App;