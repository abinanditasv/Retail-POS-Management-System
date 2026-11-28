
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
import SalesReport from './pages/manager/SalesReport.jsx';

import Billing from './pages/cashier/Billing.jsx';

import PanelLayout from './components/layout/PanelLayout.jsx';

import './App.css';

function App() {
  const [shopName, setShopName] = useState('');
  const location = useLocation();

  useEffect(() => {
    const storedShopName = localStorage.getItem('shopName');

    if (storedShopName) {
      setShopName(storedShopName);
    }
  }, []);

  const handleSetShopName = (name) => {
    setShopName(name);
    localStorage.setItem('shopName', name);
  };

  const renderShopAuth = () => {
    const params = new URLSearchParams(location.search);
    const isLogin = params.get('isLogin') === 'true';

    return (
      <ShopAuth
        isLogin={isLogin}
        setShopName={handleSetShopName}
      />
    );
  };

  return (
    <div>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/shop-auth" element={renderShopAuth()} />
        <Route path="/role-selection" element={<RoleSelection />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />

        {/* Manager Pages */}
        <Route
          path="/dashboard"
          element={
            <PanelLayout role="manager" shopName={shopName}>
              <Dashboard />
            </PanelLayout>
          }
        />

        <Route
          path="/manager/add-product"
          element={
            <PanelLayout role="manager" shopName={shopName}>
              <AddProduct />
            </PanelLayout>
          }
        />

        <Route
          path="/manager/delete-product"
          element={
            <PanelLayout role="manager" shopName={shopName}>
              <DeleteProduct />
            </PanelLayout>
          }
        />

        <Route
          path="/manager/update-product"
          element={
            <PanelLayout role="manager" shopName={shopName}>
              <UpdateProduct shopName={shopName} />
            </PanelLayout>
          }
        />

        <Route
          path="/manager/update-product-quantity"
          element={
            <PanelLayout role="manager" shopName={shopName}>
              <UpdateProductQuantity />
            </PanelLayout>
          }
        />

        <Route
          path="/manager/sales-report"
          element={
            <PanelLayout role="manager" shopName={shopName}>
              <SalesReport />
            </PanelLayout>
          }
        />

        {/* Cashier Pages */}
        <Route
          path="/billing"
          element={
            <PanelLayout role="cashier" shopName={shopName}>
              <Billing />
            </PanelLayout>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
