import { useState, useMemo, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import Icon from "./Icon";
import { LOCATIONS, formatPrice } from "../data/cars";
import "./Navbar.css";

export default function Navbar() {
  const { page, navigate, goBack, user, logout, wishlist, compareCars, setBrowseFilters, cars, selectedCity, setSelectedCity } = useApp();
  const [userDropdown, setUserDropdown] = useState(false);
  const [cityDropdown, setCityDropdown] = useState(false);
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const searchWrapRef = useRef(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchSuggestions = useMemo(() => {
    if (!search || search.trim().length < 2) return [];
    const q = search.trim().toLowerCase();
    return cars.filter(c =>
      `${c.make} ${c.model} ${c.type} ${c.fuel} ${c.location}`.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [cars, search]);

  const handleSearch = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    setBrowseFilters(prev => ({ ...prev, search }));
    navigate("browse");
  };

  const handleCitySelect = (city) => {
    if (setSelectedCity) setSelectedCity(city);
    setCityDropdown(false);
    setBrowseFilters(prev => ({ ...prev, location: city }));
    navigate("browse");
  };

  const handleCategoryNav = (filter) => {
    setBrowseFilters(prev => ({ ...prev, ...filter }));
    navigate("browse");
  };

  return (
    <header className="commercial-header">
      {/* TOP UTILITY STRIP */}
      <div className="top-utility-strip">
        <div className="tus-inner">
          <div className="tus-left">
            {/* City location selector */}
            <div className="tus-location-wrap">
              <button className="tus-city-btn" onClick={() => setCityDropdown(o => !o)}>
                <Icon name="mapPin" size={12} />
                <span>{selectedCity === "All" ? "All Gujarat Hubs" : `${selectedCity}, GJ`}</span>
                <Icon name="chevronDown" size={11} />
              </button>

              {cityDropdown && (
                <div className="tus-city-menu">
                  <div className="tcm-title">Select Inspection Hub</div>
                  {LOCATIONS.map(loc => (
                    <button
                      key={loc}
                      className={`tcm-item ${selectedCity === loc ? "active" : ""}`}
                      onClick={() => handleCitySelect(loc)}
                    >
                      <Icon name="mapPin" size={12} />
                      {loc === "All" ? "All Gujarat (50+ Cities)" : `${loc} Hub Center`}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="tus-sep">|</span>
            <span className="tus-hotline">
              <Icon name="phone" size={11} /> Helpline: <strong>1800-419-8899</strong> (9 AM – 8 PM)
            </span>
          </div>

          <div className="tus-right">
            <button className="tus-link" onClick={() => navigate("sell")}>
              Sell Car in 24 Hrs
            </button>
            <span className="tus-sep">|</span>
            <button className="tus-link" onClick={() => navigate("about")}>
              140-Point Inspection
            </button>
            <span className="tus-sep">|</span>
            <button className="tus-link" onClick={() => navigate("contact")}>
              RTO RC Transfer Desk
            </button>
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION BAR */}
      <div className="main-nav-bar">
        <div className="mnb-inner">
          {/* Logo */}
          <div className="portal-logo" onClick={() => navigate("home")}>
            <div className="portal-logo-mark">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <div className="portal-logo-titles">
              <span className="plt-main">Car<span className="plt-accent">Exchange</span></span>
              <span className="plt-sub">Verified Gujarat Auto Hub</span>
            </div>
          </div>

          {/* Persistent Back Button for Sub-pages */}
          {page !== "home" && page !== "signin" && page !== "register" && (
            <button className="portal-back-btn" onClick={goBack} title="Go back to previous page">
              <Icon name="arrowLeft" size={14} />
              <span>Back</span>
            </button>
          )}

          {/* Search Box with Live Typeahead Autocomplete */}
          <div className="portal-search-wrap" ref={searchWrapRef}>
            <form className="portal-search-form" onSubmit={handleSearch}>
              <Icon name="search" size={15} />
              <input
                placeholder="Search by make, model (e.g. Creta, City, Thar, Petrol, Automatic)..."
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
              />
              {search && (
                <button type="button" className="psf-clear" onClick={() => setSearch("")}>
                  <Icon name="x" size={13} />
                </button>
              )}
              <button type="submit" className="psf-submit">Search</button>
            </form>

            {/* Suggestions Dropdown */}
            {showSuggestions && searchSuggestions.length > 0 && (
              <div className="psf-suggestions-menu fade-in">
                <div className="psf-sug-title">Matching Certified Vehicles</div>
                {searchSuggestions.map(car => (
                  <div
                    key={car.id}
                    className="psf-sug-item"
                    onClick={() => {
                      setShowSuggestions(false);
                      setSearch("");
                      navigate("detail", car);
                    }}
                  >
                    <img
                      src={car.image}
                      alt={car.model}
                      className="psf-sug-thumb"
                      onError={(e) => { e.currentTarget.src = "/images/cars/creta.jpg"; }}
                    />
                    <div className="psf-sug-info">
                      <div className="psf-sug-name">{car.year} {car.make} {car.model}</div>
                      <div className="psf-sug-meta">
                        {car.fuel} • {car.transmission} • {car.location} • <strong>{formatPrice(car.price)}</strong>
                      </div>
                    </div>
                  </div>
                ))}
                <button type="button" className="psf-sug-view-all" onClick={handleSearch}>
                  See all matching results for "{search}" →
                </button>
              </div>
            )}
          </div>

          {/* Primary Nav Links */}
          <div className="portal-nav-links">
            <button
              className={`pnl-link ${page === "browse" ? "active" : ""}`}
              onClick={() => navigate("browse")}
            >
              Buy Used Cars
            </button>
            <button
              className={`pnl-link ${page === "compare" ? "active" : ""}`}
              onClick={() => navigate("compare")}
            >
              Compare Specs
              {compareCars.length > 0 && <span className="pnl-count">{compareCars.length}</span>}
            </button>
            <button
              className={`pnl-link ${page === "about" ? "active" : ""}`}
              onClick={() => navigate("about")}
            >
              Why Us
            </button>
          </div>

          {/* Right Action Buttons */}
          <div className="portal-right-actions">
            {/* Wishlist */}
            <button
              className={`pra-icon-btn ${page === "wishlist" ? "active" : ""}`}
              onClick={() => navigate("wishlist")}
              title="Saved Vehicles"
            >
              <Icon name="heart" size={18} />
              {wishlist.length > 0 && <span className="pra-badge">{wishlist.length}</span>}
            </button>

            {/* Sell Car CTA */}
            <button className="pra-sell-btn" onClick={() => navigate("sell")}>
              <span className="pra-sell-plus">+</span> Sell Your Car
            </button>

            {/* Auth or User */}
            {user ? (
              <div className="portal-user-wrap">
                <button className="portal-user-btn" onClick={() => setUserDropdown(o => !o)}>
                  <div className="pub-avatar">{user.name?.[0]?.toUpperCase() || "U"}</div>
                  <span className="pub-name">{user.name.split(" ")[0]}</span>
                  <Icon name="chevronDown" size={12} />
                </button>

                {userDropdown && (
                  <div className="portal-user-menu" onClick={() => setUserDropdown(false)}>
                    <div className="pum-header">
                      <strong>{user.name}</strong>
                      <span>{user.email}</span>
                    </div>
                    <div className="pum-divider" />
                    <button className="pum-item" onClick={() => navigate("profile")}>
                      <Icon name="user" size={14} /> My Dashboard & Bookings
                    </button>
                    <button className="pum-item" onClick={() => navigate("wishlist")}>
                      <Icon name="heart" size={14} /> Saved Cars ({wishlist.length})
                    </button>
                    <button className="pum-item" onClick={() => navigate("sell")}>
                      <Icon name="plus" size={14} /> List Another Car
                    </button>
                    <div className="pum-divider" />
                    <button className="pum-item danger" onClick={logout}>
                      <Icon name="logout" size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className="portal-signin-btn" onClick={() => navigate("signin")}>
                Sign In
              </button>
            )}

            {/* Mobile Hamburger */}
            <button className="portal-hamburger" onClick={() => setMobileMenu(o => !o)}>
              <Icon name={mobileMenu ? "x" : "list"} size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* QUICK CATEGORY STRIP */}
      <div className="category-subnav">
        <div className="csn-inner">
          <span className="csn-label">Trending in Gujarat:</span>
          <button className="csn-pill" onClick={() => handleCategoryNav({ type: "SUV" })}>
            🚙 Popular SUVs
          </button>
          <button className="csn-pill" onClick={() => handleCategoryNav({ budget: "under_10" })}>
            💰 Under ₹10 Lakh
          </button>
          <button className="csn-pill" onClick={() => handleCategoryNav({ transmission: "Automatic" })}>
            ⚙️ Automatic Only
          </button>
          <button className="csn-pill" onClick={() => handleCategoryNav({ fuel: "Electric" })}>
            ⚡ Electric Vehicles
          </button>
          <button className="csn-pill" onClick={() => handleCategoryNav({ make: "Toyota" })}>
            Toyota Certified
          </button>
          <button className="csn-pill" onClick={() => handleCategoryNav({ make: "Hyundai" })}>
            Hyundai Low KM
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenu && (
        <div className="mobile-portal-drawer">
          <div className="mpd-links">
            <button onClick={() => { setMobileMenu(false); navigate("browse"); }}>Browse Inventory</button>
            <button onClick={() => { setMobileMenu(false); navigate("sell"); }}>Sell Your Car Free</button>
            <button onClick={() => { setMobileMenu(false); navigate("compare"); }}>Compare Cars ({compareCars.length})</button>
            <button onClick={() => { setMobileMenu(false); navigate("wishlist"); }}>Saved Cars ({wishlist.length})</button>
            <button onClick={() => { setMobileMenu(false); navigate("about"); }}>140-Point Inspection</button>
            <button onClick={() => { setMobileMenu(false); navigate("contact"); }}>Regional Hubs</button>
            {user ? (
              <button onClick={() => { setMobileMenu(false); navigate("profile"); }}>My Profile ({user.name})</button>
            ) : (
              <button className="mpd-signin-btn" onClick={() => { setMobileMenu(false); navigate("signin"); }}>
                Sign In to Account
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
