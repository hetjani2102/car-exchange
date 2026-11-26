import { useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Icon from "./components/Icon";

// Pages
import SignInPage from "./pages/SignInPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import BrowsePage from "./pages/BrowsePage";
import DetailPage from "./pages/DetailPage";
import SellPage from "./pages/SellPage";
import WishlistPage from "./pages/WishlistPage";
import ComparePage from "./pages/ComparePage";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

import "./styles/global.css";

const AUTH_PAGES = ["signin", "register"];

function Toast() {
  const { toast } = useApp();
  return (
    <div className={`toast-wrap ${toast.show ? "show" : ""}`}>
      <div className={`toast ${toast.type || ""}`}>
        {toast.type === "success" && <Icon name="check" size={16} />}
        {toast.type === "warn" && <Icon name="info" size={16} />}
        <span>{toast.msg}</span>
      </div>
    </div>
  );
}

function CompareBar() {
  const { compareCars, setCompareCars, navigate } = useApp();
  if (compareCars.length === 0) return null;

  return (
    <div className={`compare-bar ${compareCars.length > 0 ? "show" : ""}`}>
      <div className="compare-items">
        <span style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.7)", marginRight: 8, display: "flex", alignItems: "center", gap: 6 }}>
          <Icon name="compare" size={15} /> Compare ({compareCars.length}/3):
        </span>
        {compareCars.map(car => (
          <div key={car.id} className="compare-item">
            <img
              src={car.image}
              alt={car.model}
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
            <span>{car.make} {car.model}</span>
            <button
              className="compare-remove"
              onClick={() => setCompareCars(p => p.filter(c => c.id !== car.id))}
              title="Remove"
            >
              <Icon name="x" size={13} />
            </button>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button className="compare-btn" onClick={() => navigate("compare")}>
          Compare Specs Now →
        </button>
        <button
          onClick={() => setCompareCars([])}
          style={{
            background: "none",
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: 8,
            padding: "8px 14px",
            color: "rgba(255,255,255,0.7)",
            fontSize: 13,
            cursor: "pointer",
            fontWeight: 500,
            transition: "all 0.15s"
          }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const { page } = useApp();
  const isAuth = AUTH_PAGES.includes(page);

  const renderPage = () => {
    switch (page) {
      case "signin":    return <SignInPage />;
      case "register":  return <RegisterPage />;
      case "home":      return <HomePage />;
      case "browse":    return <BrowsePage />;
      case "detail":    return <DetailPage />;
      case "sell":      return <SellPage />;
      case "wishlist":  return <WishlistPage />;
      case "compare":   return <ComparePage />;
      case "profile":   return <ProfilePage />;
      case "about":     return <AboutPage />;
      case "contact":   return <ContactPage />;
      default:          return <HomePage />;
    }
  };

  return (
    <div className="app-root">
      {!isAuth && <Navbar />}
      <main>{renderPage()}</main>
      {!isAuth && <Footer />}
      {!isAuth && <CompareBar />}
      <Toast />
    </div>
  );
}
