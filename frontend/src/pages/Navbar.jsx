
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ shopName, role, onMenuClick, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userRole');
      navigate('/login');
    }
  };

  return (
    <header className="top-navbar">
      <div className="navbar-left">
        <button
          className="menu-toggle"
          onClick={onMenuClick}
          type="button"
        >
          ☰
        </button>

        <h2>Retail POS</h2>
      </div>

      <div className="navbar-right">
        <span className="shop-name">
          {shopName || 'My Shop'}
        </span>

        <div className="profile-info">
          <div className="profile-avatar">👤</div>

          <div>
            <strong>
              {role === 'manager' ? 'Manager' : 'Cashier'}
            </strong>
            <small>{role}</small>
          </div>
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
          type="button"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
