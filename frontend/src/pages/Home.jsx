import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="container flex min-h-screen w-full flex-col items-center justify-center px-5">
      <div className="title-container">
        <h2 className="title">
          Welcome to <span className="highlight">Retail POS</span>
        </h2>
      </div>

      <div className="button-container">
        <button
          onClick={() => navigate("/shop-auth?isLogin=false")}
          className="btn create-shop"
        >
          Create New Shop
        </button>

        <button
          onClick={() => navigate("/shop-auth?isLogin=true")}
          className="btn login"
        >
          Already have an account
        </button>
      </div>
    </div>
  );
};

export default Home;