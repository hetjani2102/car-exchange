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

function DemoBanner() {
  const { isDemo, exitDemoToAuth } = useApp();
  if (!isDemo) return null;
  return (
    <div
      style={{
        background: "linear-gradient(90deg, #0f172a 0%, #1e293b 100%)",
        color: "#e2e8f0",
        padding: "9px 20px",
        fontSize: "13px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        flexWrap: "wrap",
        borderBottom: "1px solid rgba(56, 189, 248, 0.25)"
      }}
    >
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        <Icon name="info" size={14} color="#38bdf8" />
        <strong>Demo Mode (View-Only):</strong> You can browse cars & inspect specs. Booking, ₹999 holds, selling & loans require an account.
      </span>
      <button
        type="button"
        onClick={() => exitDemoToAuth("register")}
        style={{
          background: "#2563eb",
          color: "#ffffff",
          border: "none",
          borderRadius: 7,
          padding: "5px 12px",
          fontSize: "12px",
          fontWeight: 700,
          cursor: "pointer"
        }}
      >
        Create Free Account / Sign In →
      </button>
    </div>
  );
}

export default function App() {
  const { page, user } = useApp();
  const isAuth = AUTH_PAGES.includes(page) || !user;

  const renderPage = () => {
    if (!user) {
      return page === "register" ? <RegisterPage /> : <SignInPage />;
    }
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
      {!isAuth && <DemoBanner />}
      <main>{renderPage()}</main>
      {!isAuth && <Footer />}
      {!isAuth && <CompareBar />}
      <Toast />
    </div>
  );
}
