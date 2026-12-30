import { useState } from "react";
import { useApp } from "../context/AppContext";
import { formatPrice, formatEMI } from "../data/cars";
import { isValidIndianPhone, isValidName, isFutureOrTodayDate } from "../utils/validation";
import { CarCard } from "../components/CarCard";
import BrandMark from "../components/BrandMark";
import Icon from "../components/Icon";
import "./DetailPage.css";

const INSPECTION_CATEGORIES = [
  {
    name: "Engine & Powertrain",
    score: "32/32 Points",
    status: "Passed",
    items: ["Engine Oil & Filter condition", "Coolant level & radiator check", "Turbocharger boost pressure", "Transmission gear shift fluidity", "Exhaust emission test"]
  },
  {
    name: "Brakes & Suspension",
    score: "28/28 Points",
    status: "Passed",
    items: ["Brake pad thickness (> 75%)", "ABS electronic sensor calibration", "Shock absorber rebound damping", "Wheel bearing integrity", "Tyre tread depth (> 5mm remaining)"]
  },
  {
    name: "Electricals & Battery",
    score: "30/30 Points",
    status: "Passed",
    items: ["12V / High voltage battery health check", "Alternator charging voltage", "Infotainment & touchscreen response", "Headlamps, LED DRLs & tail lights", "Instrument cluster diagnostics"]
  },
  {
    name: "Exterior & Body Frame",
    score: "30/30 Points",
    status: "Passed",
    items: ["No structural apron or pillar repairs", "Paint thickness meter verified", "Windshield & side glass genuine stamp", "Door latch & boot seal check", "Underbody zero rust inspection"]
  },
  {
    name: "Interior & Air Conditioning",
    score: "20/20 Points",
    status: "Passed",
    items: ["Dual-zone AC chilling performance", "Airbag sensor continuity check", "Upholstery & seat foam condition", "Power window motor speeds", "Cabin deodorization & sanitize treatment"]
  }
];

export default function DetailPage() {
  const { selectedCar: car, cars, user, isDemo, navigate, goBack, exitDemoToAuth, toggleWishlist, wishlist, showToast, bookTestDrive, reserveCar, applyForLoan } = useApp();
  const [activePhoto, setActivePhoto] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [testDriveModal, setTestDriveModal] = useState(false);
  const [contactModal, setContactModal] = useState(false);
  const [reserveModal, setReserveModal] = useState(false);
  const [reserveReceipt, setReserveReceipt] = useState(null);
  const [loanSubmitted, setLoanSubmitted] = useState(null);
  const [demoGateAction, setDemoGateAction] = useState(null);

  // EMI Calculator states
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [tenureYears, setTenureYears] = useState(5);
  const interestRate = 8.75; // Annual %

  // Test drive form (pre-filled for signed-in buyer)
  const [tdForm, setTdForm] = useState({
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    time: "11:00 AM",
    deliveryType: "Doorstep Delivery (Home / Office)",
    name: user?.name || "",
    phone: (user?.phone || "").replace(/^\+91\s*/, "")
  });
  const [tdErrors, setTdErrors] = useState({});

  // Reservation form (pre-filled for signed-in buyer)
  const [resForm, setResForm] = useState({
    name: user?.name || "",
    phone: (user?.phone || "").replace(/^\+91\s*/, ""),
    paymentMethod: "UPI (Google Pay / PhonePe / Paytm)"
  });
  const [resErrors, setResErrors] = useState({});

  if (!car) {
    navigate("browse");
    return null;
  }

  const gallery = car.gallery && car.gallery.length > 0 ? car.gallery : [car.image];
  const wished = wishlist.some(c => c.id === car.id);
  const similar = cars.filter(c => c.id !== car.id && (c.type === car.type || c.make === car.make)).slice(0, 3);

  // EMI Math
  const principal = car.price * (1 - downPaymentPct / 100);
  const r = (interestRate / 100) / 12;
  const n = tenureYears * 12;
  const calculatedEMI = Math.round((principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  const totalPayable = calculatedEMI * n;
  const totalInterest = Math.max(0, totalPayable - principal);

  const handleBookTestDrive = (e) => {
    e.preventDefault();
    const errs = {};
    if (!isFutureOrTodayDate(tdForm.date)) errs.date = "Select today or a future date";
    if (!isValidName(tdForm.name)) errs.name = "Enter your full name (min 2 letters)";
    if (!isValidIndianPhone(tdForm.phone)) errs.phone = "Enter a valid 10-digit Indian mobile (starts with 6–9)";
    if (Object.keys(errs).length) {
      setTdErrors(errs);
      return;
    }
    bookTestDrive(car, tdForm);
    setTdErrors({});
    setTestDriveModal(false);
  };

  const handleReserveSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!isValidName(resForm.name)) errs.name = "Enter your full name (min 2 letters)";
    if (!isValidIndianPhone(resForm.phone)) errs.phone = "Enter a valid 10-digit Indian mobile (starts with 6–9)";
    if (Object.keys(errs).length) {
      setResErrors(errs);
      return;
    }
    setResErrors({});
    const receipt = reserveCar(car, resForm);
    setReserveReceipt(receipt);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast("Listing link copied to clipboard!", "success");
    } else {
      showToast("Listing shared!", "default");
    }
  };

  return (
    <div className="detail-page page-enter">
      <div className="detail-inner">
        {/* BREADCRUMB WITH BACK BUTTON */}
        <div className="breadcrumb">
          <button className="breadcrumb-back-btn" onClick={goBack} title="Go back to previous page">
            <Icon name="arrowLeft" size={13} /> Back
          </button>
          <span className="bc-divider">|</span>
          <button onClick={() => navigate("home")}>Home</button>
          <Icon name="chevronRight" size={13} />
          <button onClick={() => navigate("browse")}>Inventory</button>
          <Icon name="chevronRight" size={13} />
          <span>{car.year} {car.make} {car.model}</span>
        </div>

        {/* CAROBVIOUS-INSPIRED VDP TOP VEHICLE HEADER STRIP */}
        <div className="vdp-top-header">
          <div className="vdp-th-left">
            <h1 className="vdp-title">
              {car.year} {car.make} <span className="vdp-blue-word">{car.model}</span>
            </h1>
            <div className="vdp-track-underline" />

            <div className="vdp-dealer-strip">
              <div className="vdp-ds-logo">
                <BrandMark name={car.make} size={22} />
              </div>
              <div className="vdp-ds-info">
                <strong>{car.seller}</strong>
                <span>{car.sellerType || "Verified Hub"} · {car.location}, Gujarat</span>
              </div>
              <div className="vdp-ds-actions">
                <button
                  type="button"
                  className="vdp-ds-inv-btn"
                  onClick={() => navigate("browse")}
                >
                  View {car.location} Inventory ↗
                </button>
              </div>
            </div>
          </div>

          <div className="vdp-price-float-card">
            <span className="vdp-pfc-label">Direct Certified Price</span>
            <strong className="vdp-pfc-val">{formatPrice(car.price)}</strong>
            <span className="vdp-pfc-emi">EMI from {formatEMI(car.price)} · 0% Commission</span>
          </div>
        </div>

        <div className="detail-layout">
          {/* LEFT COLUMN: Gallery & Deep Tabs */}
          <div className="detail-left">
            {/* Gallery Section */}
            <div className="detail-gallery-card">
              <div className="dg-main-photo">
                <img
                  src={gallery[activePhoto] || car.image}
                  alt={`${car.make} ${car.model}`}
                  className="dg-hero-img"
                  onError={(e) => {
                    e.currentTarget.src = "/images/cars/creta.jpg";
                  }}
                />
                <div className="dg-badges">
                  {car.badge && <span className="dg-badge featured">{car.badge}</span>}
                  <span className="dg-badge verified">
                    <Icon name="shield" size={12} /> 140-Point Certified Pass
                  </span>
                </div>
                <div className="dg-actions">
                  <button
                    className={`dg-btn-icon ${wished ? "active" : ""}`}
                    onClick={(e) => toggleWishlist(e, car)}
                    title="Save to Wishlist"
                  >
                    <Icon name={wished ? "heartFill" : "heart"} size={17} />
                  </button>
                  <button className="dg-btn-icon" onClick={handleShare} title="Share Car">
                    <Icon name="share" size={16} />
                  </button>
                </div>
              </div>

              {/* Thumbnails */}
              {gallery.length > 1 && (
                <div className="dg-thumbs">
                  {gallery.map((img, i) => (
                    <button
                      key={i}
                      className={`dg-thumb ${activePhoto === i ? "active" : ""}`}
                      onClick={() => setActivePhoto(i)}
                    >
                      <img
                        src={img}
                        alt={`Angle ${i + 1}`}
                        onError={(e) => {
                          e.currentTarget.src = "/images/cars/creta.jpg";
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CAROBVIOUS-INSPIRED KEY SPECS ICON-TILE PANEL */}
            <div className="vdp-keyspecs-card">
              <div className="vdp-ks-head">
                <div>
                  <h2>KEY <span className="vdp-blue-word">SPECS</span></h2>
                  <div className="vdp-track-underline" />
                </div>
                <span className="vdp-ks-score">
                  <Icon name="shield" size={13} color="#059669" /> {car.inspectionScore || 96}/100 Certified
                </span>
              </div>

              <div className="vdp-ks-grid">
                <div className="vdp-ks-item">
                  <div className="vdp-ks-icon"><Icon name="fuel" size={18} /></div>
                  <div>
                    <span>Fuel Type</span>
                    <strong>{car.fuel}</strong>
                  </div>
                </div>

                <div className="vdp-ks-item">
                  <div className="vdp-ks-icon"><Icon name="gear" size={18} /></div>
                  <div>
                    <span>Transmission</span>
                    <strong>{car.transmission}</strong>
                  </div>
                </div>

                <div className="vdp-ks-item">
                  <div className="vdp-ks-icon"><Icon name="settings" size={18} /></div>
                  <div>
                    <span>Engine</span>
                    <strong>{car.engine}</strong>
                  </div>
                </div>

                <div className="vdp-ks-item">
                  <div className="vdp-ks-icon"><Icon name="speedometer" size={18} /></div>
                  <div>
                    <span>Odometer</span>
                    <strong>{car.km.toLocaleString("en-IN")} km</strong>
                  </div>
                </div>

                <div className="vdp-ks-item">
                  <div className="vdp-ks-icon"><Icon name="user" size={18} /></div>
                  <div>
                    <span>Ownership</span>
                    <strong>{car.owners === 1 ? "1st Owner" : `${car.owners} Owners`}</strong>
                  </div>
                </div>

                <div className="vdp-ks-item">
                  <div className="vdp-ks-icon"><Icon name="mapPin" size={18} /></div>
                  <div>
                    <span>RTO & City</span>
                    <strong>{car.rto || `${car.location}, GJ`}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="detail-tabs">
              <button
                className={`d-tab ${activeTab === "overview" ? "active" : ""}`}
                onClick={() => setActiveTab("overview")}
              >
                Overview & Features
              </button>
              <button
                className={`d-tab ${activeTab === "inspection" ? "active" : ""}`}
                onClick={() => setActiveTab("inspection")}
              >
                140-Point Inspection Report
              </button>
              <button
                className={`d-tab ${activeTab === "emi" ? "active" : ""}`}
                onClick={() => setActiveTab("emi")}
              >
                Loan & EMI Calculator
              </button>
              <button
                className={`d-tab ${activeTab === "seller" ? "active" : ""}`}
                onClick={() => setActiveTab("seller")}
              >
                Seller & Location
              </button>
            </div>

            {/* TAB CONTENT 1: OVERVIEW */}
            {activeTab === "overview" && (
              <div className="tab-pane fade-in">
                <div className="detail-card">
                  <h3>Vehicle Description</h3>
                  <p className="dc-description">{car.description}</p>

                  <h3 style={{ marginTop: 28, marginBottom: 16 }}>Key Specifications</h3>
                  <div className="specs-table-grid">
                    <div className="st-item">
                      <span className="st-lbl"><Icon name="calendar" size={14} /> Manufacturing Year</span>
                      <span className="st-val">{car.year}</span>
                    </div>
                    <div className="st-item">
                      <span className="st-lbl"><Icon name="speedometer" size={14} /> Kilometers Driven</span>
                      <span className="st-val">{car.km.toLocaleString("en-IN")} km</span>
                    </div>
                    <div className="st-item">
                      <span className="st-lbl"><Icon name="fuel" size={14} /> Fuel Type</span>
                      <span className="st-val">{car.fuel}</span>
                    </div>
                    <div className="st-item">
                      <span className="st-lbl"><Icon name="gear" size={14} /> Transmission</span>
                      <span className="st-val">{car.transmission}</span>
                    </div>
                    <div className="st-item">
                      <span className="st-lbl"><Icon name="car" size={14} /> Engine / Powertrain</span>
                      <span className="st-val">{car.engine}</span>
                    </div>
                    <div className="st-item">
                      <span className="st-lbl"><Icon name="user" size={14} /> Ownership</span>
                      <span className="st-val">{car.owners === 1 ? "1st Owner (Single Hand)" : `${car.owners} Owners`}</span>
                    </div>
                    <div className="st-item">
                      <span className="st-lbl"><Icon name="tag" size={14} /> Registration RTO</span>
                      <span className="st-val">{car.rto || "Gujarat Registered"}</span>
                    </div>
                    <div className="st-item">
                      <span className="st-lbl"><Icon name="shield" size={14} /> Insurance Status</span>
                      <span className="st-val">{car.insurance || "Comprehensive Valid"}</span>
                    </div>
                    <div className="st-item">
                      <span className="st-lbl"><Icon name="trending" size={14} /> Fuel Economy / Range</span>
                      <span className="st-val">{car.mileage || "18.5 kmpl"}</span>
                    </div>
                    <div className="st-item">
                      <span className="st-lbl"><Icon name="mapPin" size={14} /> Registered City</span>
                      <span className="st-val">{car.location}, Gujarat</span>
                    </div>
                  </div>

                  <div className="dc-perks-box">
                    <div className="dcp-title">Guaranteed with this purchase:</div>
                    <div className="dcp-grid">
                      <div className="dcp-item">
                        <Icon name="check" size={16} /> 7-Day Money Back Trial (100% Refundable)
                      </div>
                      <div className="dcp-item">
                        <Icon name="check" size={16} /> Free RC Transfer & Legal Paperwork Included
                      </div>
                      <div className="dcp-item">
                        <Icon name="check" size={16} /> 12-Month Comprehensive Engine & Gearbox Warranty
                      </div>
                      <div className="dcp-item">
                        <Icon name="check" size={16} /> Zero Commission / Direct Deal Transparent Pricing
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: 140-POINT INSPECTION */}
            {activeTab === "inspection" && (
              <div className="tab-pane fade-in">
                <div className="detail-card">
                  <div className="inspection-header">
                    <div>
                      <h3>140-Point Technical Inspection</h3>
                      <p>Inspected by certified CarExchange master technicians in {car.location}.</p>
                    </div>
                    <div className="inspection-score-badge">
                      <span className="isb-num">{car.inspectionScore || 96}/100</span>
                      <span className="isb-lbl">Certified Pass</span>
                    </div>
                  </div>

                  <div className="inspection-categories">
                    {INSPECTION_CATEGORIES.map((cat, idx) => (
                      <div key={idx} className="ic-card">
                        <div className="ic-top">
                          <div className="ic-name">
                            <Icon name="check" size={16} />
                            <strong>{cat.name}</strong>
                          </div>
                          <span className="ic-score">{cat.score} • {cat.status}</span>
                        </div>
                        <ul className="ic-list">
                          {cat.items.map((item, i) => (
                            <li key={i}>
                              <span className="ic-bullet">✓</span> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 3: EMI CALCULATOR */}
            {activeTab === "emi" && (
              <div className="tab-pane fade-in">
                <div className="detail-card">
                  <h3>Interactive Loan & EMI Calculator</h3>
                  <p className="dc-description">Customize your down payment and tenure to plan your monthly budget.</p>

                  <div className="emi-calculator-grid">
                    <div className="emi-inputs">
                      <div className="emi-input-field">
                        <div className="eif-header">
                          <label>Down Payment ({downPaymentPct}%)</label>
                          <span>₹{(car.price * (downPaymentPct / 100)).toLocaleString("en-IN")}</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="80"
                          step="5"
                          value={downPaymentPct}
                          onChange={e => setDownPaymentPct(Number(e.target.value))}
                          className="emi-slider"
                        />
                        <div className="slider-limits">
                          <span>10% (Min)</span>
                          <span>80% (Max)</span>
                        </div>
                      </div>

                      <div className="emi-input-field">
                        <div className="eif-header">
                          <label>Loan Tenure</label>
                          <span>{tenureYears} Years ({tenureYears * 12} Months)</span>
                        </div>
                        <div className="tenure-pills">
                          {[1, 2, 3, 4, 5, 7].map(yrs => (
                            <button
                              key={yrs}
                              className={`tp-btn ${tenureYears === yrs ? "active" : ""}`}
                              onClick={() => setTenureYears(yrs)}
                            >
                              {yrs}Y
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="emi-note">
                        <Icon name="info" size={15} /> Fixed interest rate calculated at {interestRate}% p.a. through our partner banks (HDFC, ICICI, SBI).
                      </div>
                    </div>

                    <div className="emi-summary-box">
                      <div className="esb-title">Estimated Monthly Payment</div>
                      <div className="esb-amount">₹{calculatedEMI.toLocaleString("en-IN")} <span>/ month</span></div>

                      <div className="esb-breakdown">
                        <div className="esb-row">
                          <span>Loan Principal:</span>
                          <strong>₹{Math.round(principal).toLocaleString("en-IN")}</strong>
                        </div>
                        <div className="esb-row">
                          <span>Total Interest:</span>
                          <strong>₹{Math.round(totalInterest).toLocaleString("en-IN")}</strong>
                        </div>
                        <div className="esb-row total">
                          <span>Total Loan Repayable:</span>
                          <strong>₹{Math.round(totalPayable).toLocaleString("en-IN")}</strong>
                        </div>
                      </div>

                      {loanSubmitted && loanSubmitted.carId === car.id ? (
                        <div style={{ marginTop: 12, padding: "12px 14px", borderRadius: 10, background: "#ecfdf5", border: "1px solid #a7f3d0", fontSize: 13, color: "#065f46" }}>
                          <strong>Pre-Approval Submitted (#{loanSubmitted.id})</strong>
                          <div style={{ marginTop: 4 }}>Track this loan request in your Profile Dashboard.</div>
                          <button
                            type="button"
                            onClick={() => navigate("profile")}
                            style={{ marginTop: 8, background: "#059669", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                          >
                            View in Profile →
                          </button>
                        </div>
                      ) : (
                        <button
                          className="esb-apply-btn"
                          onClick={() => {
                            if (isDemo) {
                              setDemoGateAction("Apply for an Instant Car Loan");
                              return;
                            }
                            const app = applyForLoan(car, { principal, emi: calculatedEMI, tenureYears, interestRate });
                            if (app) setLoanSubmitted(app);
                          }}
                        >
                          {isDemo ? "Sign In to Apply for Car Loan →" : "Apply for Instant Car Loan →"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 4: SELLER INFO */}
            {activeTab === "seller" && (
              <div className="tab-pane fade-in">
                <div className="detail-card">
                  <h3>Seller Profile & Dealership</h3>
                  <div className="seller-profile-box">
                    <div className="sp-header">
                      <div className="sp-avatar">{car.seller?.[0] || "S"}</div>
                      <div>
                        <h4>{car.seller}</h4>
                        <span className="sp-badge"><Icon name="shield" size={12} /> {car.sellerType || "Verified Dealer"}</span>
                      </div>
                      <div className="sp-rating">
                        <Icon name="star" size={14} color="#F59E0B" /> {car.rating || 4.8} ({car.reviews || 24} reviews)
                      </div>
                    </div>

                    <div className="sp-details">
                      <div className="spd-row">
                        <Icon name="mapPin" size={16} />
                        <span>Showroom / Hub Location: {car.location}, Gujarat</span>
                      </div>
                      <div className="spd-row">
                        <Icon name="phone" size={16} />
                        <span>Direct Telephone: {car.phone}</span>
                      </div>
                      <div className="spd-row">
                        <Icon name="calendar" size={16} />
                        <span>Listed: {car.posted}</span>
                      </div>
                    </div>

                    <div className="sp-btns">
                      <button
                        className="sp-btn-phone"
                        onClick={() => {
                          if (isDemo) {
                            setDemoGateAction("Contact Seller & Hub Phone");
                            return;
                          }
                          setContactModal(true);
                        }}
                      >
                        <Icon name="phone" size={16} /> {isDemo ? "Sign In to View Seller Phone" : `Call Seller (${car.phone})`}
                      </button>
                      <button
                        className="sp-btn-whatsapp"
                        onClick={() => {
                          if (isDemo) {
                            setDemoGateAction("Chat with Seller on WhatsApp");
                            return;
                          }
                          const raw = (car.phone || "+919898012345").replace(/\D/g, "");
                          const waPhone = raw.length === 10 ? `91${raw}` : raw;
                          const msg = `Hi ${car.seller}, I am interested in your ${car.year} ${car.make} ${car.model} listed on CarExchange (${formatPrice(car.price)}). Is it available for inspection?`;
                          window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
                          showToast("Opening WhatsApp chat with seller...", "success");
                        }}
                      >
                        Chat on WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Price Card & Immediate Action */}
          <div className="detail-right">
            <div className="pricing-action-card">
              <div className="pac-header">
                <span className="pac-make" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <BrandMark name={car.make} size={18} />
                  <span>{car.make}</span>
                </span>
                <h2>{car.year} {car.model}</h2>
                <div className="pac-loc">
                  <Icon name="mapPin" size={13} /> {car.location}, Gujarat
                </div>
              </div>

              <div className="pac-pricing-box">
                <div className="pac-price">{formatPrice(car.price)}</div>
                <div className="pac-emi-tag">
                  EMI starting from <strong>{formatEMI(car.price)}</strong>
                </div>
              </div>

              <div className="pac-key-chips">
                <span className="pac-chip"><Icon name="speedometer" size={12} /> {car.km.toLocaleString("en-IN")} km</span>
                <span className="pac-chip"><Icon name="fuel" size={12} /> {car.fuel}</span>
                <span className="pac-chip"><Icon name="gear" size={12} /> {car.transmission}</span>
                <span className="pac-chip"><Icon name="user" size={12} /> {car.owners === 1 ? "1st Owner" : `${car.owners} Owners`}</span>
              </div>

              {/* COMMERCIAL CTAs */}
              <div className="pac-cta-buttons">
                {isDemo && (
                  <div style={{ padding: "10px 12px", borderRadius: 10, background: "#eff6ff", border: "1px solid #bfdbfe", fontSize: 12.5, color: "#1e3a8a", lineHeight: 1.45 }}>
                    <strong>Demo Mode (View-Only):</strong> Vehicle booking, ₹999 holds & seller contact are locked.{" "}
                    <button
                      type="button"
                      onClick={() => exitDemoToAuth("register")}
                      style={{ background: "none", border: "none", color: "#2563eb", fontWeight: 700, cursor: "pointer", padding: 0, textDecoration: "underline" }}
                    >
                      Create a free account
                    </button>{" "}
                    to book.
                  </div>
                )}

                {/* RESERVE TOKEN BUTTON (Crucial commercial feature) */}
                <button
                  className="pac-btn-reserve"
                  onClick={() => {
                    if (isDemo) {
                      setDemoGateAction("Reserve Vehicle for ₹999");
                      return;
                    }
                    setReserveModal(true);
                  }}
                >
                  <div className="pbr-main">
                    <Icon name={isDemo ? "lock" : "shield"} size={16} /> Reserve for ₹999
                  </div>
                  <div className="pbr-sub">{isDemo ? "Sign in required to lock car" : "Holds Car for 48 Hrs (100% Refundable)"}</div>
                </button>

                {/* TEST DRIVE BUTTON */}
                <button
                  className="pac-btn-primary"
                  onClick={() => {
                    if (isDemo) {
                      setDemoGateAction("Book a Doorstep Test Drive");
                      return;
                    }
                    setTestDriveModal(true);
                  }}
                >
                  <Icon name={isDemo ? "lock" : "calendar"} size={16} /> Book Free Doorstep Test Drive
                </button>

                {/* CONTACT SELLER */}
                <button
                  className="pac-btn-secondary"
                  onClick={() => {
                    if (isDemo) {
                      setDemoGateAction("Contact Verified Hub / Seller");
                      return;
                    }
                    setContactModal(true);
                  }}
                >
                  <Icon name={isDemo ? "lock" : "phone"} size={16} /> Contact Verified Hub / Seller
                </button>
              </div>

              <div className="pac-guarantees">
                <div className="pac-g-item">
                  <Icon name="check" size={14} color="#10B981" /> <strong>Free Doorstep Test Drive</strong> in {car.location}
                </div>
                <div className="pac-g-item">
                  <Icon name="check" size={14} color="#10B981" /> <strong>140-Point Technical Certification</strong>
                </div>
                <div className="pac-g-item">
                  <Icon name="check" size={14} color="#10B981" /> <strong>7-Day Money Back Guarantee</strong>
                </div>
                <div className="pac-g-item">
                  <Icon name="check" size={14} color="#10B981" /> <strong>Free RC Transfer & Paperwork</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SIMILAR CARS */}
        {similar.length > 0 && (
          <section className="similar-section">
            <div className="section-head">
              <div>
                <div className="section-label">Recommendations</div>
                <h2>Similar Cars You May Like</h2>
              </div>
              <button className="section-link" onClick={() => navigate("browse")}>
                View All <Icon name="arrowRight" size={14} />
              </button>
            </div>
            <div className="similar-grid">
              {similar.map(c => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* RESERVE CAR MODAL (₹999 Refundable Token) */}
      {reserveModal && (
        <div className="modal-overlay fade-in" onClick={() => { if (!reserveReceipt) setReserveModal(false); }}>
          <div className="modal-card reserve-modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{reserveReceipt ? "Vehicle Reservation Confirmed" : "Hold This Car with ₹999"}</h3>
              <button className="modal-close" onClick={() => { setReserveModal(false); setReserveReceipt(null); }}>
                <Icon name="x" size={16} />
              </button>
            </div>

            {!reserveReceipt ? (
              <>
                <p className="modal-subtitle">
                  Lock <strong>{car.year} {car.make} {car.model}</strong> for 48 hours so no other buyer can purchase it while you arrange loan or test drive.
                </p>

                <div className="reserve-highlight-banner">
                  <div className="rhb-badge">100% Refundable</div>
                  <div className="rhb-text">
                    Cancel anytime within 48 hours for an instant, zero-penalty refund directly to your account.
                  </div>
                </div>

                <div className="reserve-car-mini">
                  <img src={car.image} alt={car.model} />
                  <div>
                    <div className="rcm-title">{car.year} {car.make} {car.model}</div>
                    <div className="rcm-price">{formatPrice(car.price)} • {car.location} Hub</div>
                  </div>
                </div>

                <form onSubmit={handleReserveSubmit} className="modal-form" noValidate>
                  <div className={`modal-field ${resErrors.name ? "has-error" : ""}`}>
                    <label>Your Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Patel"
                      value={resForm.name}
                      onChange={e => {
                        setResForm(f => ({ ...f, name: e.target.value }));
                        setResErrors(err => ({ ...err, name: "" }));
                      }}
                    />
                    {resErrors.name && (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {resErrors.name}</span>
                    )}
                  </div>

                  <div className={`modal-field ${resErrors.phone ? "has-error" : ""}`}>
                    <label>Mobile Number (For Holding OTP & WhatsApp Receipt) *</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 00000"
                      value={resForm.phone}
                      onChange={e => {
                        setResForm(f => ({ ...f, phone: e.target.value }));
                        setResErrors(err => ({ ...err, phone: "" }));
                      }}
                    />
                    {resErrors.phone && (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {resErrors.phone}</span>
                    )}
                  </div>

                  <div className="modal-field">
                    <label>Select Payment Method (₹999 Refundable Deposit)</label>
                    <select
                      value={resForm.paymentMethod}
                      onChange={e => setResForm(f => ({ ...f, paymentMethod: e.target.value }))}
                    >
                      <option value="UPI (Google Pay / PhonePe / Paytm)">UPI (Instant GPay / PhonePe / Paytm)</option>
                      <option value="Credit / Debit Card">Credit / Debit Card (Visa, MasterCard, RuPay)</option>
                      <option value="NetBanking">NetBanking (HDFC, ICICI, SBI, Axis)</option>
                    </select>
                  </div>

                  <button type="submit" className="modal-submit-reserve-btn">
                    Pay ₹999 & Lock Car for 48 Hours →
                  </button>
                </form>
              </>
            ) : (
              <div className="reserve-receipt-view fade-in">
                <div className="rrv-check-icon">✓</div>
                <h4>Reservation Active!</h4>
                <div className="rrv-code">Hold Token: <strong>{reserveReceipt.id}</strong></div>
                <p className="rrv-desc">
                  This <strong>{reserveReceipt.carName}</strong> is exclusively reserved for <strong>{reserveReceipt.buyerName}</strong> for 48 hours.
                </p>

                <div className="rrv-details-box">
                  <div className="rrv-row">
                    <span>Deposit Paid:</span>
                    <strong>₹{reserveReceipt.tokenAmount} (100% Refundable)</strong>
                  </div>
                  <div className="rrv-row">
                    <span>Payment Mode:</span>
                    <span>{reserveReceipt.paymentMethod}</span>
                  </div>
                  <div className="rrv-row">
                    <span>Hold Valid Till:</span>
                    <strong>{reserveReceipt.validTill}</strong>
                  </div>
                </div>

                <div className="rrv-actions">
                  <button
                    className="modal-submit-btn"
                    onClick={() => {
                      setReserveModal(false);
                      setReserveReceipt(null);
                      showToast("Reservation saved in your account dashboard!", "success");
                    }}
                  >
                    Done & View Car Details
                  </button>
                  <button
                    className="modal-secondary-btn"
                    onClick={() => {
                      setReserveModal(false);
                      setReserveReceipt(null);
                      setTestDriveModal(true);
                    }}
                  >
                    Now Schedule Doorstep Test Drive →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TEST DRIVE BOOKING MODAL */}
      {testDriveModal && (
        <div className="modal-overlay fade-in" onClick={() => setTestDriveModal(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Schedule Free Test Drive</h3>
              <button className="modal-close" onClick={() => setTestDriveModal(false)}>
                <Icon name="x" size={16} />
              </button>
            </div>
            <p className="modal-subtitle">Experience {car.year} {car.make} {car.model} with our certified driver.</p>

            <form onSubmit={handleBookTestDrive} className="modal-form" noValidate>
              <div className="modal-field">
                <label>Where would you like the test drive?</label>
                <select
                  value={tdForm.deliveryType}
                  onChange={e => setTdForm(f => ({ ...f, deliveryType: e.target.value }))}
                >
                  <option value="Doorstep Delivery (Home / Office)">Bring to My Home or Office (Free Doorstep)</option>
                  <option value={`Visit ${car.location} Hub Center`}>I will visit {car.location} Inspection Hub</option>
                </select>
              </div>

              <div className={`modal-field ${tdErrors.date ? "has-error" : ""}`}>
                <label>Select Preferred Date *</label>
                <input
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={tdForm.date}
                  onChange={e => {
                    setTdForm(f => ({ ...f, date: e.target.value }));
                    setTdErrors(err => ({ ...err, date: "" }));
                  }}
                />
                {tdErrors.date && (
                  <span className="field-error-msg"><Icon name="info" size={12} /> {tdErrors.date}</span>
                )}
              </div>

              <div className="modal-field">
                <label>Preferred Time Slot *</label>
                <select
                  value={tdForm.time}
                  onChange={e => setTdForm(f => ({ ...f, time: e.target.value }))}
                >
                  <option value="10:00 AM">10:00 AM – Morning</option>
                  <option value="11:00 AM">11:00 AM – Late Morning</option>
                  <option value="12:00 PM">12:00 PM – Noon</option>
                  <option value="03:00 PM">03:00 PM – Afternoon</option>
                  <option value="05:30 PM">05:30 PM – Evening</option>
                </select>
              </div>

              <div className={`modal-field ${tdErrors.name ? "has-error" : ""}`}>
                <label>Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Arjun Patel"
                  value={tdForm.name}
                  onChange={e => {
                    setTdForm(f => ({ ...f, name: e.target.value }));
                    setTdErrors(err => ({ ...err, name: "" }));
                  }}
                />
                {tdErrors.name && (
                  <span className="field-error-msg"><Icon name="info" size={12} /> {tdErrors.name}</span>
                )}
              </div>

              <div className={`modal-field ${tdErrors.phone ? "has-error" : ""}`}>
                <label>Mobile Number (WhatsApp) *</label>
                <input
                  type="tel"
                  placeholder="+91 98765 00000"
                  value={tdForm.phone}
                  onChange={e => {
                    setTdForm(f => ({ ...f, phone: e.target.value }));
                    setTdErrors(err => ({ ...err, phone: "" }));
                  }}
                />
                {tdErrors.phone && (
                  <span className="field-error-msg"><Icon name="info" size={12} /> {tdErrors.phone}</span>
                )}
              </div>

              <button type="submit" className="modal-submit-btn">
                Confirm Free Test Drive Booking →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CONTACT SELLER MODAL */}
      {contactModal && (
        <div className="modal-overlay fade-in" onClick={() => setContactModal(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Direct Seller Connection</h3>
              <button className="modal-close" onClick={() => setContactModal(false)}>
                <Icon name="x" size={16} />
              </button>
            </div>

            <div className="seller-contact-content">
              <div className="scc-icon"><Icon name="phone" size={32} color="#2563eb" /></div>
              <h4>{car.seller}</h4>
              <p className="scc-phone">{car.phone}</p>
              <span className="scc-verified"><Icon name="shield" size={12} /> Verified Gujarat Hub Seller</span>

              <div className="scc-btns">
                <a href={`tel:${car.phone}`} className="scc-call-btn" onClick={() => showToast(`Calling ${car.phone}...`, "success")}>
                  Call Now
                </a>
                <button className="scc-chat-btn" onClick={() => { setContactModal(false); showToast("WhatsApp chat initiated!", "success"); }}>
                  Open WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DEMO MODE ACCESS GATE MODAL */}
      {demoGateAction && (
        <div className="modal-overlay fade-in" onClick={() => setDemoGateAction(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Account Required</h3>
              <button className="modal-close" onClick={() => setDemoGateAction(null)}>
                <Icon name="x" size={16} />
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, paddingTop: 4 }}>
              <div style={{ padding: "14px 16px", borderRadius: 12, background: "#eff6ff", border: "1px solid #bfdbfe", color: "#1e3a8a", fontSize: 14, lineHeight: 1.5 }}>
                <strong>{demoGateAction}</strong> is disabled in <strong>View-Only Demo Mode</strong>. You can preview cars, inspection reports, and EMI estimates freely. Sign in or create a free account to unlock bookings, ₹999 holds, and seller contact.
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="modal-submit-btn"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setDemoGateAction(null);
                    exitDemoToAuth("register");
                  }}
                >
                  Create Free Account →
                </button>
                <button
                  type="button"
                  className="modal-secondary-btn"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setDemoGateAction(null);
                    exitDemoToAuth("signin");
                  }}
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
