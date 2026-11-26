import { useApp } from "../context/AppContext";
import Icon from "./Icon";
import "./Footer.css";

export default function Footer() {
  const { navigate, setBrowseFilters } = useApp();

  const handleCityFilter = (city) => {
    setBrowseFilters(prev => ({ ...prev, location: city }));
    navigate("browse");
  };

  const handleBrandFilter = (make) => {
    setBrowseFilters(prev => ({ ...prev, make }));
    navigate("browse");
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-brand">
            <div className="footer-logo" onClick={() => navigate("home")}>
              <div className="footer-logo-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                  <circle cx="7" cy="17" r="2" />
                  <path d="M9 17h6" />
                  <circle cx="17" cy="17" r="2" />
                </svg>
              </div>
              <span>Car<span className="fl-accent">Exchange</span></span>
            </div>

            <p className="footer-desc">
              Gujarat's trusted marketplace for buying and selling verified pre-owned cars. Direct seller deals with 140-point technical inspection and paperless RC transfer.
            </p>

            <div className="footer-contact-info">
              <div className="fci-row">
                <Icon name="mapPin" size={14} /> SG Highway Hub, Ahmedabad, Gujarat 380054
              </div>
              <div className="fci-row">
                <Icon name="phone" size={14} /> +91 (079) 4000 8899 / +91 98765 43210
              </div>
              <div className="fci-row">
                <Icon name="mail" size={14} /> support@carexchange.in
              </div>
            </div>
          </div>

          {/* Quick Hubs */}
          <div className="footer-col">
            <div className="footer-col-title">Hub Locations</div>
            <ul>
              <li><button onClick={() => handleCityFilter("Ahmedabad")}>Ahmedabad Certified Hub</button></li>
              <li><button onClick={() => handleCityFilter("Surat")}>Surat Ring Road Center</button></li>
              <li><button onClick={() => handleCityFilter("Vadodara")}>Vadodara Alkapuri Hub</button></li>
              <li><button onClick={() => handleCityFilter("Rajkot")}>Rajkot 150ft Ring Rd</button></li>
              <li><button onClick={() => handleCityFilter("Anand")}>Anand & Kheda Branch</button></li>
            </ul>
          </div>

          {/* Popular Brands */}
          <div className="footer-col">
            <div className="footer-col-title">Top Manufacturers</div>
            <ul>
              <li><button onClick={() => handleBrandFilter("Toyota")}>Certified Toyota Cars</button></li>
              <li><button onClick={() => handleBrandFilter("Hyundai")}>Used Hyundai Models</button></li>
              <li><button onClick={() => handleBrandFilter("Honda")}>Pre-Owned Honda Cars</button></li>
              <li><button onClick={() => handleBrandFilter("BMW")}>Luxury BMW Inventory</button></li>
              <li><button onClick={() => handleBrandFilter("Tata")}>Tata EV & SUV Range</button></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="footer-col">
            <div className="footer-col-title">Services & Tools</div>
            <ul>
              <li><button onClick={() => navigate("sell")}>Sell Your Car (Free)</button></li>
              <li><button onClick={() => navigate("compare")}>Compare Car Specs</button></li>
              <li><button onClick={() => navigate("about")}>140-Point Inspection Guide</button></li>
              <li><button onClick={() => navigate("contact")}>Schedule Doorstep Evaluation</button></li>
              <li><button onClick={() => navigate("about")}>RTO Ownership Transfer Guide</button></li>
            </ul>
          </div>
        </div>

        {/* BOTTOM STRIP */}
        <div className="footer-bottom">
          <div className="fb-copy">
            © {new Date().getFullYear()} CarExchange Technologies Pvt Ltd. All rights reserved.
          </div>

          <div className="footer-trust-pills">
            <span className="f-pill"><Icon name="shield" size={13} /> 256-Bit SSL Secured</span>
            <span className="f-pill"><Icon name="check" size={13} /> Gujarat RTO Registered</span>
            <span className="f-pill"><Icon name="award" size={13} /> ISO 9001:2015 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
