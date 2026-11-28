
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      <header className="home-header">
        <div className="brand">
          <span className="brand-icon">🛒</span>
          <span>Retail POS</span>
        </div>
        <span className="brand-tagline">
          Smart Shop Management
        </span>
      </header>

      <main className="hero-section">

        <div className="hero-left">

          <div className="hero-badge">
            ✦ SMART RETAIL MANAGEMENT
          </div>

          <h1 className="hero-title">
            Welcome to
            <span>
              Retail <strong>POS</strong>
            </span>
          </h1>

          <p className="hero-description">
            Your complete solution for smarter shop management.
            Manage products, track sales, generate bills, and
            simplify your daily business operations.
          </p>

          <div className="hero-buttons">
            <button
              className="hero-btn create-btn"
              onClick={() => navigate("/shop-auth?isLogin=false")}
            >
              ＋ Create New Shop <span>→</span>
            </button>

            <button
              className="hero-btn login-btn"
              onClick={() => navigate("/shop-auth?isLogin=true")}
            >
              ↗ Already have an account <span>→</span>
            </button>
          </div>

          <div className="hero-features">

            <div className="hero-feature">
              <span className="feature-icon orange">▥</span>
              <p>Track Sales<br />in Real-Time</p>
            </div>

            <div className="hero-feature">
              <span className="feature-icon purple">🛍</span>
              <p>Manage<br />Products Easily</p>
            </div>

            <div className="hero-feature">
              <span className="feature-icon green">✓</span>
              <p>Secure &<br />Reliable</p>
            </div>

          </div>
        </div>

        <div className="hero-right">
          <div className="hero-image-card">
            <div className="image-label">
              SMART SHOPPING
            </div>
            <div className="shopping-illustration">
              🛒
            </div>
            <div className="pos-display">
              <span>RETAIL POS</span>
              <div className="pos-icons">
                <div>🧾<small>Billing</small></div>
                <div>📦<small>Products</small></div>
                <div>📊<small>Reports</small></div>
              </div>
            </div>
          </div>
        </div>

      </main>

      <footer className="home-footer">
        Smarter Management <span>•</span> Better Business
      </footer>

    </div>
  );
};

export default Home;
