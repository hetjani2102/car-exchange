import { useState } from "react";
import { useApp } from "../context/AppContext";
import { formatPrice } from "../data/cars";
import { CarCard } from "../components/CarCard";
import Icon from "../components/Icon";
import "./ProfilePage.css";

export default function ProfilePage() {
  const { user, logout, navigate, goBack, showToast, cars, wishlist, bookings, reservations } = useApp();
  const [activeTab, setActiveTab] = useState(reservations && reservations.length > 0 ? "reservations" : "bookings");

  if (!user) {
    navigate("signin");
    return null;
  }

  // Filter listings by current user or mock demo user
  const myListings = cars.filter(c => c.seller?.toLowerCase().includes(user.name.toLowerCase().split(" ")[0]) || c.badge === "New Listing" || c.badge === "Verified Listing");

  return (
    <div className="profile-page page-enter">
      <div className="profile-inner">
        <div className="page-top-back-row">
          <button className="top-back-pill" onClick={goBack} title="Go back">
            <Icon name="arrowLeft" size={13} /> Back to Marketplace
          </button>
        </div>

        {/* HEADER PROFILE CARD */}
        <div className="profile-header-card">
          <div className="phc-avatar">
            {user.name?.[0]?.toUpperCase() || "U"}
          </div>

          <div className="phc-info">
            <div className="phc-name-row">
              <h1>{user.name}</h1>
              <span className="phc-badge"><Icon name="shield" size={12} /> Verified Buyer & Seller</span>
            </div>
            <p className="phc-email">{user.email}</p>
            <div className="phc-meta">
              <span><Icon name="mapPin" size={13} /> {user.city || "Ahmedabad, Gujarat"}</span>
              <span><Icon name="calendar" size={13} /> Member since {user.joined || "2025"}</span>
              <span><Icon name="phone" size={13} /> {user.phone || "+91 98765 43210"}</span>
            </div>
          </div>

          <div className="phc-actions">
            <button className="phc-add-btn" onClick={() => navigate("sell")}>
              <Icon name="plus" size={14} /> Sell a Vehicle
            </button>
            <button className="phc-logout-btn" onClick={logout}>
              <Icon name="logout" size={14} /> Sign Out
            </button>
          </div>
        </div>

        {/* METRICS ROW */}
        <div className="profile-stats">
          <div className="ps-card">
            <span className="ps-num">{reservations?.length || 0}</span>
            <span className="ps-label">Active Holds (₹999)</span>
          </div>
          <div className="ps-card">
            <span className="ps-num">{bookings.length}</span>
            <span className="ps-label">Test Drives Booked</span>
          </div>
          <div className="ps-card">
            <span className="ps-num">{wishlist.length}</span>
            <span className="ps-label">Saved Cars</span>
          </div>
          <div className="ps-card">
            <span className="ps-num">{myListings.length}</span>
            <span className="ps-label">My Listed Vehicles</span>
          </div>
        </div>

        {/* TABS */}
        <div className="profile-tabs">
          <button
            className={`pt-tab ${activeTab === "reservations" ? "active" : ""}`}
            onClick={() => setActiveTab("reservations")}
          >
            Car Reservations ({reservations?.length || 0})
          </button>
          <button
            className={`pt-tab ${activeTab === "bookings" ? "active" : ""}`}
            onClick={() => setActiveTab("bookings")}
          >
            Doorstep Test Drives ({bookings.length})
          </button>
          <button
            className={`pt-tab ${activeTab === "listings" ? "active" : ""}`}
            onClick={() => setActiveTab("listings")}
          >
            My Listed Cars ({myListings.length})
          </button>
          <button
            className={`pt-tab ${activeTab === "wishlist" ? "active" : ""}`}
            onClick={() => setActiveTab("wishlist")}
          >
            Saved Cars ({wishlist.length})
          </button>
        </div>

        {/* TAB 0: RESERVATIONS */}
        {activeTab === "reservations" && (
          <div className="profile-section fade-in">
            <div className="ps-top">
              <h3>Active Vehicle Reservations (48-Hr Hold)</h3>
              <button className="ps-btn-ghost" onClick={() => navigate("browse")}>
                + Reserve Another Car
              </button>
            </div>

            {(!reservations || reservations.length === 0) ? (
              <div className="empty-profile-box">
                <Icon name="shield" size={40} color="#059669" />
                <h4>No Active Vehicle Holds</h4>
                <p>Reserve any car in the inventory for ₹999 to lock it exclusively for 48 hours with a 100% money-back guarantee.</p>
                <button className="ps-action-btn" onClick={() => navigate("browse")}>
                  Browse Certified Cars to Reserve
                </button>
              </div>
            ) : (
              <div className="bookings-list">
                {reservations.map(res => (
                  <div key={res.id} className="booking-card reservation-card">
                    <img
                      src={res.carImage}
                      alt={res.carName}
                      className="bc-thumb"
                      onError={(e) => {
                        e.currentTarget.src = "/images/cars/creta.jpg";
                      }}
                    />
                    <div className="bc-info">
                      <div className="bc-title">{res.carName}</div>
                      <div className="bc-meta">
                        <span>Hold Token: <strong>{res.id}</strong></span>
                        <span>Deposit: <strong>₹{res.tokenAmount}</strong> (100% Refundable)</span>
                        <span>Valid Until: <strong>{res.validTill}</strong></span>
                      </div>
                      <div className="bc-status-pill green">
                        <span className="status-dot green" /> {res.status} • Exclusive Buyer Hold
                      </div>
                    </div>
                    <div className="bc-actions">
                      <button className="bc-call-btn" onClick={() => navigate("browse")}>
                        View Car Details
                      </button>
                      <button
                        className="bc-call-btn ghost"
                        onClick={() => showToast(`₹999 Token Refund initiated for #${res.id}. Credited in 15 mins.`, "success")}
                      >
                        Cancel & Instant Refund
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 1: TEST DRIVE BOOKINGS */}
        {activeTab === "bookings" && (
          <div className="profile-section fade-in">
            <div className="ps-top">
              <h3>Scheduled Doorstep Test Drives</h3>
              <button className="ps-btn-ghost" onClick={() => navigate("browse")}>
                + Book Another Car
              </button>
            </div>

            {bookings.length === 0 ? (
              <div className="empty-profile-box">
                <Icon name="calendar" size={40} color="#94a3b8" />
                <h4>No Scheduled Test Drives</h4>
                <p>Browse any vehicle from the inventory and click "Book Free Test Drive" to schedule doorstep inspection.</p>
                <button className="ps-action-btn" onClick={() => navigate("browse")}>
                  Browse Cars to Test Drive
                </button>
              </div>
            ) : (
              <div className="bookings-list">
                {bookings.map(b => (
                  <div key={b.id} className="booking-card">
                    <img
                      src={b.carImage}
                      alt={b.carName}
                      className="bc-thumb"
                      onError={(e) => {
                        e.currentTarget.src = "/images/cars/creta.jpg";
                      }}
                    />
                    <div className="bc-info">
                      <div className="bc-title">{b.carName}</div>
                      <div className="bc-meta">
                        <span><Icon name="calendar" size={13} /> {b.date} at {b.time}</span>
                        <span><Icon name="mapPin" size={13} /> {b.location} Hub</span>
                        {b.deliveryType && <span>• {b.deliveryType}</span>}
                      </div>
                      <div className="bc-status-pill">
                        <span className="status-dot" /> {b.status} • Mobile Technician Assigned
                      </div>
                    </div>
                    <div className="bc-actions">
                      <button className="bc-call-btn" onClick={() => showToast(`Calling Hub at ${b.sellerPhone}...`, "success")}>
                        Call Hub Center
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MY LISTINGS */}
        {activeTab === "listings" && (
          <div className="profile-section fade-in">
            <div className="ps-top">
              <h3>My Live Vehicle Listings</h3>
              <button className="ps-action-btn" onClick={() => navigate("sell")}>
                <Icon name="plus" size={14} /> Add New Listing
              </button>
            </div>

            {myListings.length === 0 ? (
              <div className="empty-profile-box">
                <Icon name="car" size={40} color="#94a3b8" />
                <h4>You Haven't Listed Any Cars Yet</h4>
                <p>Post your vehicle for free, connect directly with 8,400+ verified buyers in Gujarat, and enjoy zero commission.</p>
                <button className="ps-action-btn" onClick={() => navigate("sell")}>
                  List Your Car Free
                </button>
              </div>
            ) : (
              <div className="my-listings-list">
                {myListings.map(car => (
                  <div key={car.id} className="my-listing-card">
                    <img
                      src={car.image}
                      alt={car.model}
                      className="mlc-img"
                      onError={(e) => {
                        e.currentTarget.src = "/images/cars/creta.jpg";
                      }}
                    />
                    <div className="mlc-info">
                      <div className="mlc-name">{car.year} {car.make} {car.model}</div>
                      <div className="mlc-price">{formatPrice(car.price)}</div>
                      <div className="mlc-meta">
                        <span className="mlc-status">● Live Marketplace</span>
                        <span>{car.km.toLocaleString("en-IN")} km</span>
                        <span>{car.fuel}</span>
                        <span>{car.location}</span>
                      </div>
                    </div>
                    <div className="mlc-actions">
                      <button className="mlc-btn" onClick={() => navigate("detail", car)}>
                        View Live
                      </button>
                      <button className="mlc-btn danger" onClick={() => showToast("Listing temporarily paused", "warn")}>
                        Pause
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SAVED CARS */}
        {activeTab === "wishlist" && (
          <div className="profile-section fade-in">
            <div className="ps-top">
              <h3>Saved Vehicles</h3>
              <button className="ps-btn-ghost" onClick={() => navigate("browse")}>
                Browse More
              </button>
            </div>

            {wishlist.length === 0 ? (
              <div className="empty-profile-box">
                <Icon name="heart" size={40} color="#94a3b8" />
                <h4>No Saved Cars</h4>
                <p>Browse inventory and tap the heart icon on any car to save it for quick reference.</p>
                <button className="ps-action-btn" onClick={() => navigate("browse")}>
                  Explore Cars
                </button>
              </div>
            ) : (
              <div className="profile-wishlist-grid">
                {wishlist.map(car => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
