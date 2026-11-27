import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css'; // Import the CSS

const Navbar = ({ shopName, setShopName }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        setShopName('');
        navigate('/');
    };

    // Hide navbar on home/login pages if not logged in
    const hideNavbarPaths = ['/', '/login', '/create-account', '/shop-auth'];
    if (!shopName && hideNavbarPaths.includes(location.pathname)) {
        return null;
    }

    return (
        <nav className="navbar">
            <div className="nav-left">
                <button onClick={() => navigate(-1)} className="nav-button">← Back</button>
                <Link to="/" className="nav-link">Home</Link>
                {shopName && <span className="shop-name">Welcome, {shopName}</span>}
            </div>
            <div className="nav-right">
                <Link to="/login?role=manager" className="nav-link">Manager Login</Link>
                <Link to="/login?role=cashier" className="nav-link">Cashier Login</Link>
                {shopName && (
                    <button onClick={handleLogout} className="nav-button logout">Logout</button>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
