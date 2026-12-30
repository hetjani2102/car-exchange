import { useState, useRef, useEffect } from "react";
import { useApp, getInitials } from "../context/AppContext";
import Icon from "./Icon";
import { LOCATIONS } from "../data/cars";
import "./Navbar.css";

export default function Navbar() {
  const { page, navigate, user, isDemo, logout, exitDemoToAuth, wishlist, compareCars, setBrowseFilters, selectedCity, setSelectedCity } = useApp();
  const [userDropdown, setUserDropdown] = useState(false);
  const [cityDropdown, setCityDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const cityRef = useRef(null);
  const userRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (cityRef.current && !cityRef.current.contains(e.target)) setCityDropdown(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserDropdown(false);
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleCitySelect = (city) => {
    if (setSelectedCity) setSelectedCity(city);
    setCityDropdown(false);
    setBrowseFilters(prev => ({ ...prev, location: city }));
    navigate("browse");
  };

  return (
    <header className="ah-navbar">
      <div className="ah-nav-inner">
        {/* Left: Wordmark + City Hub Pill */}
        <div className="ah-nav-left">
          <div className="ah-brand" onClick={() => navigate("home")}>
            <div className="ah-brand-mark">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <span className="ah-brand-text">Car<span>Exchange</span></span>
          </div>

          <div className="ah-city-wrap" ref={cityRef}>
            <button className="ah-city-pill" onClick={() => setCityDropdown(o => !o)}>
              <Icon name="mapPin" size={13} color="#38bdf8" />
              <span>{selectedCity === "All" ? "All Gujarat" : selectedCity}</span>
              <Icon name="chevronDown" size={12} />
            </button>

            {cityDropdown && (
              <div className="ah-dropdown-menu left">
                <div className="ah-dm-title">Inspection Hub</div>
                {LOCATIONS.map(loc => (
                  <button
                    key={loc}
                    className={`ah-dm-item ${selectedCity === loc ? "active" : ""}`}
                    onClick={() => handleCitySelect(loc)}
                  >
                    <Icon name="mapPin" size={13} />
                    <span>{loc === "All" ? "All Gujarat Hubs" : `${loc} Center`}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center: Clean Navigation Links */}
        <nav className="ah-nav-links" aria-label="Main navigation">
          <button className={`ah-nav-link ${page === "home" ? "active" : ""}`} onClick={() => navigate("home")}>
            Home
          </button>
          <button className={`ah-nav-link ${page === "browse" ? "active" : ""}`} onClick={() => navigate("browse")}>
            Buy Cars
          </button>
          <button className={`ah-nav-link ${page === "sell" ? "active" : ""}`} onClick={() => navigate("sell")}>
            Sell Car
          </button>
          <button className={`ah-nav-link ${page === "compare" ? "active" : ""}`} onClick={() => navigate("compare")}>
            Compare
            {compareCars.length > 0 && <span className="ah-nav-badge">{compareCars.length}</span>}
          </button>
          <button className={`ah-nav-link ${page === "about" ? "active" : ""}`} onClick={() => navigate("about")}>
            Inspection
          </button>
          <button className={`ah-nav-link ${page === "contact" ? "active" : ""}`} onClick={() => navigate("contact")}>
            Support
          </button>
        </nav>

        {/* Right: Actions */}
        <div className="ah-nav-right">
          <button
            className={`ah-icon-action ${page === "wishlist" ? "active" : ""}`}
            onClick={() => navigate("wishlist")}
            title="Saved Vehicles"
          >
            <Icon name="heart" size={17} />
            {wishlist.length > 0 && <span className="ah-dot-badge">{wishlist.length}</span>}
          </button>

          {user ? (
            <div className="ah-user-wrap" ref={userRef}>
              <button className="ah-user-pill" onClick={() => setUserDropdown(o => !o)}>
                <span className="ah-user-avatar">{isDemo ? "DM" : getInitials(user.name)}</span>
                <span className="ah-user-name">{isDemo ? "Demo Mode" : user.name.split(" ")[0]}</span>
                <Icon name="chevronDown" size={12} />
              </button>

              {userDropdown && (
                <div className="ah-dropdown-menu right" onClick={() => setUserDropdown(false)}>
                  <div className="ah-dm-user-head">
                    <strong>{user.name}</strong>
                    <span>{isDemo ? "View-Only Preview Session" : user.email}</span>
                  </div>
                  <div className="ah-dm-sep" />
                  {isDemo ? (
                    <>
                      <button className="ah-dm-item" onClick={() => exitDemoToAuth("register")}>
                        <Icon name="user" size={14} /> Create Free Account
                      </button>
                      <button className="ah-dm-item" onClick={() => exitDemoToAuth("signin")}>
                        <Icon name="lock" size={14} /> Sign In with Email
                      </button>
                      <div className="ah-dm-sep" />
                      <button className="ah-dm-item danger" onClick={logout}>
                        <Icon name="logout" size={14} /> Exit Demo Mode
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="ah-dm-item" onClick={() => navigate("profile")}>
                        <Icon name="user" size={14} /> My Dashboard & Bookings
                      </button>
                      <button className="ah-dm-item" onClick={() => navigate("wishlist")}>
                        <Icon name="heart" size={14} /> Saved Cars ({wishlist.length})
                      </button>
                      <button className="ah-dm-item" onClick={() => navigate("sell")}>
                        <Icon name="plus" size={14} /> List a Car
                      </button>
                      <div className="ah-dm-sep" />
                      <button className="ah-dm-item danger" onClick={logout}>
                        <Icon name="logout" size={14} /> Sign Out
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ) : (
            <button className="ah-signin-pill" onClick={() => navigate("signin")}>
              Sign In
            </button>
          )}

          <button className="ah-primary-cta" onClick={() => navigate("sell")}>
            <Icon name="plus" size={15} />
            <span>Sell Car</span>
          </button>

          <button className="ah-mobile-toggle" onClick={() => setMobileMenu(o => !o)} aria-label="Menu">
            <Icon name={mobileMenu ? "x" : "list"} size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenu && (
        <div className="ah-mobile-drawer">
          <button onClick={() => { setMobileMenu(false); navigate("home"); }}>Home</button>
          <button onClick={() => { setMobileMenu(false); navigate("browse"); }}>Buy Certified Cars</button>
          <button onClick={() => { setMobileMenu(false); navigate("sell"); }}>Sell Your Car</button>
          <button onClick={() => { setMobileMenu(false); navigate("compare"); }}>Compare ({compareCars.length})</button>
          <button onClick={() => { setMobileMenu(false); navigate("wishlist"); }}>Saved Cars ({wishlist.length})</button>
          <button onClick={() => { setMobileMenu(false); navigate("about"); }}>140-Point Inspection</button>
          <button onClick={() => { setMobileMenu(false); navigate("contact"); }}>Hub Support</button>
          {isDemo ? (
            <button className="ah-mob-signin" onClick={() => { setMobileMenu(false); exitDemoToAuth("register"); }}>
              Create Free Account / Sign In
            </button>
          ) : user ? (
            <button onClick={() => { setMobileMenu(false); navigate("profile"); }}>My Dashboard ({user.name.split(" ")[0]})</button>
          ) : (
            <button className="ah-mob-signin" onClick={() => { setMobileMenu(false); navigate("signin"); }}>Sign In</button>
          )}
        </div>
      )}
    </header>
  );
}
