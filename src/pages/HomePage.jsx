import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { BRANDS, formatPrice, formatEMI } from "../data/cars";
import { CarCard } from "../components/CarCard";
import Icon from "../components/Icon";
import "./HomePage.css";

// Interactive Valuation Model Base Data
const VALUATION_DATA = {
  Maruti: { base: 650000, depYear: 40000 },
  Hyundai: { base: 950000, depYear: 60000 },
  Honda: { base: 1050000, depYear: 70000 },
  Toyota: { base: 1600000, depYear: 90000 },
  Tata: { base: 1100000, depYear: 65000 },
  Kia: { base: 1250000, depYear: 75000 },
  BMW: { base: 3800000, depYear: 250000 },
  Mahindra: { base: 1300000, depYear: 80000 }
};

const INSPECTION_ZONES = [
  {
    id: "engine",
    title: "Engine & Transmission",
    points: 32,
    icon: "settings",
    tests: ["Cylinder compression ratio balanced", "OBD-II error memory clear (0 DTCs)", "Transmission clutch & synchro health", "Radiator pressure & coolant test", "Exhaust emission & catalytic converter"]
  },
  {
    id: "chassis",
    title: "Chassis & Frame Integrity",
    points: 30,
    icon: "shield",
    tests: ["Aprons, pillars & cowl free of rework", "Original OEM spot welds verified", "Digital paint thickness gauge test", "No flood or water immersion marks", "Underbody anti-corrosion barrier check"]
  },
  {
    id: "brakes",
    title: "Brakes & Suspension",
    points: 28,
    icon: "speedometer",
    tests: ["Front/Rear brake pad thickness > 75%", "ABS pump & sensor latency checked", "Strut rebound & bush play test", "Steering rack backlash calibration", "Tyre tread depth measured > 5.2mm"]
  },
  {
    id: "electrical",
    title: "Electrical & Computer Diagnostics",
    points: 30,
    icon: "gear",
    tests: ["12V / EV high-voltage health > 95%", "Airbag squib circuit continuity pass", "Infotainment & camera latency check", "LED matrix headlight lumen rating", "Alternator load regulation stable"]
  },
  {
    id: "interior",
    title: "Interior & Air Conditioning",
    points: 20,
    icon: "check",
    tests: ["AC evaporator chilling to 6.2°C", "Cabin HEPA sanitize & deodorization", "Power seat motors & seatbelts pass", "All power windows anti-pinch test", "Odometer cluster tampering scan"]
  }
];

export default function HomePage() {
  const { cars, navigate, setBrowseFilters } = useApp();

  // Tabbed Console State: 'buy' | 'valuation' | 'emi'
  const [activeTab, setActiveTab] = useState("buy");

  // Buy Console Filters
  const [selectedBodyType, setSelectedBodyType] = useState("All");
  const [selectedBudget, setSelectedBudget] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");

  // Valuation Tool State
  const [valBrand, setValBrand] = useState("Hyundai");
  const [valYear, setValYear] = useState(2021);
  const [valKm, setValKm] = useState(35000);
  const [valTrans, setValTrans] = useState("Automatic");

  // Inspection Blueprint State
  const [activeZone, setActiveZone] = useState(INSPECTION_ZONES[0]);

  // Filtered Count for Console
  const matchingCount = useMemo(() => {
    return cars.filter(c => {
      if (selectedBodyType !== "All" && c.type !== selectedBodyType) return false;
      if (selectedBrand !== "All" && c.make !== selectedBrand) return false;
      if (selectedBudget === "under_10" && c.price > 1000000) return false;
      if (selectedBudget === "10_20" && (c.price < 1000000 || c.price > 2000000)) return false;
      if (selectedBudget === "20_plus" && c.price < 2000000) return false;
      return true;
    }).length;
  }, [cars, selectedBodyType, selectedBrand, selectedBudget]);

  // Live Valuation Calculator
  const estimatedValuation = useMemo(() => {
    const config = VALUATION_DATA[valBrand] || { base: 900000, depYear: 50000 };
    const age = 2025 - valYear;
    let base = config.base - (age * config.depYear);
    if (valTrans === "Automatic") base += 60000;
    const kmDep = (valKm / 10000) * 18000;
    base = Math.max(300000, base - kmDep);
    const low = Math.round((base * 0.95) / 10000) * 10000;
    const high = Math.round((base * 1.05) / 10000) * 10000;
    return { low, high };
  }, [valBrand, valYear, valKm, valTrans]);

  const handleLaunchBrowse = () => {
    setBrowseFilters(prev => ({
      ...prev,
      type: selectedBodyType,
      budget: selectedBudget,
      make: selectedBrand
    }));
    navigate("browse");
  };

  const handleBrandSelect = (make) => {
    setBrowseFilters(prev => ({ ...prev, make }));
    navigate("browse");
  };

  const hotDeals = cars.filter(c => c.badge === "Hot Deal" || c.badge === "Featured").slice(0, 4);
  const suvs = cars.filter(c => c.type === "SUV").slice(0, 4);
  const commuters = cars.filter(c => c.fuel === "Electric" || c.type === "Hatchback").slice(0, 4);

  return (
    <div className="home-commercial page-enter">
      {/* SECTION 1: PRODUCT SEARCH CONSOLE (CLEAN & POWERFUL) */}
      <section className="search-console-hero">
        <div className="sch-inner">
          {/* High-Impact Hero Headline */}
          <div className="hero-branding-intro">
            <div className="hbi-tag">
              <span className="hbi-dot" /> Verified Gujarat Hub Network (50+ Cities)
            </div>
            <h1>Buy & Sell Certified Pre-Owned Cars with Confidence</h1>
            <p>
              Experience 140-point technical certification, 7-day money-back guarantee, free doorstep test drives, and 100% refundable token hold.
            </p>
            <div className="hbi-trust-badges">
              <span>✓ 140-Point Rigorous Check</span>
              <span>✓ 7-Day Money Back</span>
              <span>✓ ₹999 Refundable Hold</span>
              <span>✓ 1-Year Engine Warranty</span>
              <span>✓ Free RC Transfer</span>
            </div>
          </div>

          <div className="sch-card">
            {/* Console Mode Tabs */}
            <div className="sch-tabs">
              <button
                className={`sch-tab ${activeTab === "buy" ? "active" : ""}`}
                onClick={() => setActiveTab("buy")}
              >
                <Icon name="search" size={15} /> Buy Certified Used Car
              </button>
              <button
                className={`sch-tab ${activeTab === "valuation" ? "active" : ""}`}
                onClick={() => setActiveTab("valuation")}
              >
                <Icon name="trending" size={15} /> Instant Car Valuation
              </button>
              <button
                className={`sch-tab ${activeTab === "sell" ? "active" : ""}`}
                onClick={() => navigate("sell")}
              >
                <Icon name="plus" size={15} /> Sell Your Car Free
              </button>
            </div>

            {/* TAB 1: BUY CAR CONSOLE */}
            {activeTab === "buy" && (
              <div className="sch-body fade-in">
                {/* Visual Body Style Selectors */}
                <div className="sch-body-types-row">
                  <div className="sbtr-title">Select Body Style:</div>
                  <div className="sbtr-pills">
                    {[
                      { id: "All", label: "All Body Types", icon: "🚗" },
                      { id: "SUV", label: "SUV & 4x4", icon: "🚙" },
                      { id: "Sedan", label: "Sedan", icon: "🚘" },
                      { id: "Hatchback", label: "Hatchback", icon: "🚗" }
                    ].map(b => (
                      <button
                        key={b.id}
                        className={`sbtr-pill ${selectedBodyType === b.id ? "active" : ""}`}
                        onClick={() => setSelectedBodyType(b.id)}
                      >
                        <span className="sbtr-icon">{b.icon}</span>
                        <span>{b.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Filters Grid */}
                <div className="sch-filters-grid">
                  {/* Budget Segment */}
                  <div className="sch-field">
                    <label>Budget Segment</label>
                    <select
                      value={selectedBudget}
                      onChange={e => setSelectedBudget(e.target.value)}
                    >
                      <option value="All">Any Budget</option>
                      <option value="under_10">Under ₹10 Lakh</option>
                      <option value="10_20">₹10 Lakh – ₹20 Lakh</option>
                      <option value="20_plus">₹20 Lakh & Above</option>
                    </select>
                  </div>

                  {/* Manufacturer */}
                  <div className="sch-field">
                    <label>Preferred Manufacturer</label>
                    <select
                      value={selectedBrand}
                      onChange={e => setSelectedBrand(e.target.value)}
                    >
                      <option value="All">All Manufacturers</option>
                      {BRANDS.map(b => (
                        <option key={b.name} value={b.name}>{b.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Hub / Location */}
                  <div className="sch-field">
                    <label>Hub Location</label>
                    <div className="sch-static-city">
                      <Icon name="mapPin" size={14} /> Gujarat (Doorstep Test Drive)
                    </div>
                  </div>

                  {/* Main Action Button */}
                  <button className="sch-cta-btn" onClick={handleLaunchBrowse}>
                    Show {matchingCount} Certified Cars →
                  </button>
                </div>

                {/* Quick Trust Bar Inside Hero */}
                <div className="sch-trust-strip">
                  <div className="sts-item">
                    <Icon name="shield" size={14} color="#059669" />
                    <span><strong>140-Point Technical Check</strong> on all vehicles</span>
                  </div>
                  <div className="sts-item">
                    <Icon name="check" size={14} color="#059669" />
                    <span><strong>7-Day Return Guarantee</strong> (100% money back)</span>
                  </div>
                  <div className="sts-item">
                    <Icon name="award" size={14} color="#059669" />
                    <span><strong>Zero Brokerage</strong> • Direct owner price</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: INSTANT CAR VALUATION (INTERACTIVE WIDGET) */}
            {activeTab === "valuation" && (
              <div className="sch-body fade-in">
                <div className="val-tool-grid">
                  <div className="val-inputs">
                    <div className="val-inputs-title">
                      <h3>Instant Gujarat Market Value Calculator</h3>
                      <p>Real-time algorithm calculating fair resale price based on 8,000+ local transactions.</p>
                    </div>

                    <div className="val-form-row">
                      <div className="sch-field">
                        <label>Brand</label>
                        <select value={valBrand} onChange={e => setValBrand(e.target.value)}>
                          {Object.keys(VALUATION_DATA).map(m => (
                            <option key={m} value={m}>{m}</option>
                          ))}
                        </select>
                      </div>

                      <div className="sch-field">
                        <label>Registration Year</label>
                        <select value={valYear} onChange={e => setValYear(Number(e.target.value))}>
                          {[2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017].map(y => (
                            <option key={y} value={y}>{y}</option>
                          ))}
                        </select>
                      </div>

                      <div className="sch-field">
                        <label>Transmission</label>
                        <select value={valTrans} onChange={e => setValTrans(e.target.value)}>
                          <option value="Automatic">Automatic</option>
                          <option value="Manual">Manual</option>
                        </select>
                      </div>
                    </div>

                    <div className="val-slider-wrap">
                      <div className="vsw-head">
                        <label>Approximate Odometer Reading</label>
                        <span>{valKm.toLocaleString("en-IN")} km</span>
                      </div>
                      <input
                        type="range"
                        min="5000"
                        max="90000"
                        step="5000"
                        value={valKm}
                        onChange={e => setValKm(Number(e.target.value))}
                        className="val-slider"
                      />
                    </div>
                  </div>

                  <div className="val-result-box">
                    <span className="vrb-tag">Estimated Resale Value</span>
                    <div className="vrb-price-range">
                      ₹{(estimatedValuation.low / 100000).toFixed(2)}L – ₹{(estimatedValuation.high / 100000).toFixed(2)}L
                    </div>
                    <p className="vrb-sub">
                      For a {valYear} {valBrand} ({valTrans}) with {valKm.toLocaleString("en-IN")} km in Gujarat.
                    </p>
                    <button className="vrb-btn" onClick={() => navigate("sell")}>
                      Sell at this Price in 24 Hours →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: SHELF 1 — PRICE DROPS & HOT DEALS */}
      <section className="portal-shelf-section">
        <div className="pss-inner">
          <div className="pss-header">
            <div>
              <span className="pss-badge red">🔥 Price Drop Deals</span>
              <h2>Hot Deals in Gujarat Today</h2>
              <p>Certified cars priced below current market valuation with guaranteed RC clearance.</p>
            </div>
            <button className="pss-view-all" onClick={() => navigate("browse")}>
              View All 16 Cars <Icon name="arrowRight" size={14} />
            </button>
          </div>

          <div className="pro-cars-grid">
            {hotDeals.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE 140-POINT DIAGNOSTIC SCANNER BLUEPRINT */}
      <section className="inspection-blueprint-section">
        <div className="ibs-inner">
          <div className="ibs-header">
            <span className="pss-badge blue">Technical Transparency</span>
            <h2>Our 140-Point Inspection Blueprint</h2>
            <p>Every certified vehicle passes a rigorous 5-stage mechanical and unibody diagnostic scan before listing.</p>
          </div>

          <div className="blueprint-container">
            {/* Zone Selector Nav */}
            <div className="blueprint-zone-nav">
              {INSPECTION_ZONES.map(zone => (
                <button
                  key={zone.id}
                  className={`bzn-btn ${activeZone.id === zone.id ? "active" : ""}`}
                  onClick={() => setActiveZone(zone)}
                >
                  <Icon name={zone.icon} size={16} />
                  <div className="bzn-text">
                    <strong>{zone.title}</strong>
                    <span>{zone.points} Critical Checks</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Diagnostic Details Pane */}
            <div className="blueprint-details-pane">
              <div className="bdp-head">
                <div className="bdp-title-wrap">
                  <Icon name={activeZone.icon} size={22} color="#059669" />
                  <div>
                    <h3>{activeZone.title}</h3>
                    <span>Rigorous benchmark tests performed by ASE certified automotive inspectors</span>
                  </div>
                </div>
                <div className="bdp-score-pill">
                  {activeZone.points}/{activeZone.points} Passed
                </div>
              </div>

              <div className="bdp-checks-grid">
                {activeZone.tests.map((test, idx) => (
                  <div key={idx} className="bdp-check-item">
                    <span className="bdp-check-icon">✓</span>
                    <span>{test}</span>
                  </div>
                ))}
              </div>

              <div className="bdp-guarantee-note">
                <Icon name="shield" size={16} />
                <span>If any covered part fails within 6 months or 10,000 km, we repair it under our CarExchange Warranty.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SHELF 2 — TOP RATED SUVS */}
      <section className="portal-shelf-section bg-light">
        <div className="pss-inner">
          <div className="pss-header">
            <div>
              <span className="pss-badge green">🚙 High Ground Clearance</span>
              <h2>Top-Rated SUVs for Gujarat Highways</h2>
              <p>Spacious, rugged, and road-trip ready. Thar, Creta, Seltos, and Hector.</p>
            </div>
            <button className="pss-view-all" onClick={() => { setBrowseFilters(p => ({ ...p, type: "SUV" })); navigate("browse"); }}>
              See All SUVs <Icon name="arrowRight" size={14} />
            </button>
          </div>

          <div className="pro-cars-grid">
            {suvs.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: BROWSE BY BRAND GRID */}
      <section className="portal-shelf-section">
        <div className="pss-inner">
          <div className="pss-header">
            <div>
              <span className="pss-badge">Official Hub Partners</span>
              <h2>Shop by Manufacturer</h2>
            </div>
            <button className="pss-view-all" onClick={() => navigate("browse")}>
              All Manufacturers <Icon name="arrowRight" size={14} />
            </button>
          </div>

          <div className="brand-logo-grid">
            {BRANDS.map(brand => (
              <div
                key={brand.name}
                className="blg-card"
                onClick={() => handleBrandSelect(brand.name)}
              >
                <div className="blg-logo-box">
                  <img src={brand.logo} alt={brand.name} />
                </div>
                <strong>{brand.name}</strong>
                <span>{brand.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: SHELF 3 — CITY COMMUTERS & EVS */}
      <section className="portal-shelf-section bg-light">
        <div className="pss-inner">
          <div className="pss-header">
            <div>
              <span className="pss-badge purple">⚡ Eco & City Commuters</span>
              <h2>Electric & High-Mileage Cars</h2>
              <p>Up to 23+ km/l and zero-emission electric vehicles with home charging kits.</p>
            </div>
            <button className="pss-view-all" onClick={() => navigate("browse")}>
              Browse Commuters <Icon name="arrowRight" size={14} />
            </button>
          </div>

          <div className="pro-cars-grid">
            {commuters.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: REAL REGIONAL HUBS & RTO DESK */}
      <section className="portal-shelf-section">
        <div className="pss-inner">
          <div className="hubs-feature-grid">
            <div className="hfg-content">
              <span className="pss-badge green">Doorstep Service Across Gujarat</span>
              <h2>Buy From Anywhere. We Deliver to Your Driveway.</h2>
              <p>
                From SG Highway in Ahmedabad to Ring Road in Surat and Alkapuri in Vadodara, our regional delivery trucks bring your certified car directly to your doorstep with all original RTO documentation.
              </p>

              <div className="hfg-points">
                <div className="hfg-point">
                  <div className="hfg-point-num">01</div>
                  <div>
                    <strong>Choose Your Car Online</strong>
                    <p>Review 140-point inspection report, service logs, and high-res photos.</p>
                  </div>
                </div>

                <div className="hfg-point">
                  <div className="hfg-point-num">02</div>
                  <div>
                    <strong>Free Doorstep Test Drive</strong>
                    <p>Our mobile technician brings the vehicle directly to your home or office.</p>
                  </div>
                </div>

                <div className="hfg-point">
                  <div className="hfg-point-num">03</div>
                  <div>
                    <strong>7-Day Trial & RC Transfer</strong>
                    <p>Drive for 7 days. If you don't love it, return it for 100% money back.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="hfg-hubs-box">
              <h3>Regional Inspection & Delivery Hubs</h3>
              <div className="hhb-list">
                <div className="hhb-item">
                  <div className="hhb-dot" />
                  <div>
                    <strong>Ahmedabad Central Hub</strong>
                    <span>SG Highway, Bodakdev • 450+ Certified Cars</span>
                  </div>
                </div>

                <div className="hhb-item">
                  <div className="hhb-dot" />
                  <div>
                    <strong>Surat Ring Road Center</strong>
                    <span>Luxuria Business Hub, Surat • 280+ Cars</span>
                  </div>
                </div>

                <div className="hhb-item">
                  <div className="hhb-dot" />
                  <div>
                    <strong>Vadodara Technical Station</strong>
                    <span>R.C. Dutt Road, Alkapuri • 190+ Cars</span>
                  </div>
                </div>

                <div className="hhb-item">
                  <div className="hhb-dot" />
                  <div>
                    <strong>Rajkot 150ft Delivery Desk</strong>
                    <span>Indira Circle, Rajkot • 140+ Cars</span>
                  </div>
                </div>
              </div>

              <button className="hhb-cta-btn" onClick={() => navigate("browse")}>
                Find Cars Near Me →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
