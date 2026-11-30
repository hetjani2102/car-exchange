import { useApp } from "../context/AppContext";
import { CarCard } from "../components/CarCard";
import Icon from "../components/Icon";
import "./WishlistPage.css";

export default function WishlistPage() {
  const { wishlist, navigate, goBack, user, login, showToast } = useApp();

  const handleQuickDemo = () => {
    login({
      name: "Demo Buyer",
      email: "demo@carexchange.in",
      phone: "+91 98765 00000",
      city: "Ahmedabad",
      joined: "March 2025"
    });
    showToast("Signed in as Demo Buyer!", "success");
  };

  if (!user) {
    return (
      <div className="wishlist-gate page-enter">
        <div className="wg-card">
          <div className="wg-icon">
            <Icon name="heart" size={36} color="#ef4444" />
          </div>
          <h2>Sign In to View Your Saved Cars</h2>
          <p>Save cars you love and easily compare or book test drives anytime.</p>
          <div className="wg-btns">
            <button className="wg-btn" onClick={() => navigate("signin")}>
              Sign In to Account
            </button>
            <button className="wg-demo-btn" onClick={handleQuickDemo}>
              1-Click Demo Login
            </button>
          </div>
          <button className="wg-link" onClick={() => navigate("register")}>
            New here? Create free account →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page page-enter">
      <div className="wishlist-inner">
        <div className="page-top-back-row">
          <button className="top-back-pill" onClick={goBack} title="Go back">
            <Icon name="arrowLeft" size={13} /> Back to Marketplace
          </button>
        </div>

        <div className="wishlist-header">
          <div>
            <h1>Saved Vehicles ({wishlist.length})</h1>
            <p>Compare specs, track price changes, or schedule doorstep test drives.</p>
          </div>
          {wishlist.length > 0 && (
            <button className="browse-more-btn" onClick={() => navigate("browse")}>
              <Icon name="search" size={15} /> Browse More Inventory
            </button>
          )}
        </div>

        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <div className="we-icon">
              <Icon name="heart" size={48} color="#94a3b8" />
            </div>
            <h3>Your saved list is empty</h3>
            <p>Explore our certified inventory and tap the heart icon on any car to save it here.</p>
            <button className="we-btn" onClick={() => navigate("browse")}>
              <Icon name="search" size={15} /> Explore Certified Cars
            </button>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
