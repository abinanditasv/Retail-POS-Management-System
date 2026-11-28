
import { NavLink } from 'react-router-dom';

function Sidebar({ role, onClose }) {
  const managerMenu = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Add Product', path: '/manager/add-product' },
    { name: 'Update Product', path: '/manager/update-product' },
    { name: 'Update Quantity', path: '/manager/update-product-quantity' },
    { name: 'Delete Product', path: '/manager/delete-product' },
    { name: 'Sales Report', path: '/manager/sales-report' }
  ];

  const cashierMenu = [
    { name: 'Billing', path: '/billing' }
  ];

  const menu = role === 'manager' ? managerMenu : cashierMenu;

  return (
    <aside style={{
      width: '250px',
      minHeight: '100vh',
      padding: '20px',
      background: '#172554',
      color: 'white',
      boxSizing: 'border-box'
    }}>
      <h2>Retail POS</h2>
      <p>{role === 'manager' ? 'Manager Panel' : 'Cashier Panel'}</p>

      {menu.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          onClick={onClose}
          style={({ isActive }) => ({
            display: 'block',
            color: 'white',
            padding: '12px',
            textDecoration: 'none',
            background: isActive ? '#2563eb' : 'transparent'
          })}
        >
          {item.name}
        </NavLink>
      ))}
    </aside>
  );
}

export default Sidebar;
