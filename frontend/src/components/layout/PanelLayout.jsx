
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';

import './PanelLayout.css';

function PanelLayout({ children, role, shopName }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="panel-layout">

      {/* Sidebar */}
      <div className={`panel-sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
        <Sidebar
          role={role}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* Main Content */}
      <div className="panel-main">

        {/* Top Navbar */}
        <Navbar
          shopName={shopName}
          role={role}
          onMenuClick={() => setSidebarOpen((prev) => !prev)}
          onLogout={handleLogout}
        />

        {/* Page Content */}
        <main className="panel-content">
          {children}
        </main>

      </div>
    </div>
  );
}

export default PanelLayout;
