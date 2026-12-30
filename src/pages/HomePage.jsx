import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { BRANDS, formatPrice } from "../data/cars";
import { CarCard } from "../components/CarCard";
import BrandMark from "../components/BrandMark";
import Icon from "../components/Icon";
import "./HomePage.css";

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

  // Search Console Mode
  const [activeTab, setActiveTab] = useState("buy");

  // Buy Filters
  const [keyword, setKeyword] = useState("");
  const [selectedBodyType, setSelectedBodyType] = useState("All");
  const [selectedBudget, setSelectedBudget] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");

  // Valuation Calculator
  const [valBrand, setValBrand] = useState("Hyundai");
  const [valYear, setValYear] = useState(2021);
  const [valKm, setValKm] = useState(35000);
  const [valTrans, setValTrans] = useState("Automatic");

  // Inspection Tab
  const [activeZone, setActiveZone] = useState(INSPECTION_ZONES[0]);

  const matchingCount = useMemo(() => {
    return cars.filter(c => {
      if (keyword) {
        const txt = `${c.make} ${c.model} ${c.location} ${c.fuel}`.toLowerCase();
        if (!txt.includes(keyword.toLowerCase())) return false;
      }
      if (selectedBodyType !== "All" && c.type !== selectedBodyType) return false;
      if (selectedBrand !== "All" && c.make !== selectedBrand) return false;
      if (selectedBudget === "under_10" && c.price > 1000000) return false;
      if (selectedBudget === "10_20" && (c.price < 1000000 || c.price > 2000000)) return false;
      if (selectedBudget === "20_plus" && c.price < 2000000) return false;
      return true;
    }).length;
  }, [cars, keyword, selectedBodyType, selectedBrand, selectedBudget]);

  const estimatedValuation = useMemo(() => {
    const config = VALUATION_DATA[valBrand] || { base: 900000, depYear: 50000 };
    const age = 2025 - valYear;
    let base = config.base - age * config.depYear;
    if (valTrans === "Automatic") base += 60000;
    const kmDep = (valKm / 10000) * 18000;
    base = Math.max(300000, base - kmDep);
    const low = Math.round((base * 0.95) / 10000) * 10000;
    const high = Math.round((base * 1.05) / 10000) * 10000;
    return { low, high };
  }, [valBrand, valYear, valKm, valTrans]);

  const handleLaunchBrowse = (e) => {
    if (e) e.preventDefault();
    setBrowseFilters(prev => ({
      ...prev,
      search: keyword,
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

  const featuredCars = cars.filter(c => c.badge === "Hot Deal" || c.badge === "Featured").slice(0, 4);
  const suvs = cars.filter(c => c.type === "SUV").slice(0, 4);
  const commuters = cars.filter(c => c.fuel === "Electric" || c.type === "Hatchback").slice(0, 4);
  const heroCar = cars[8] || cars[0];

  return (
    <div className="ah-home page-enter">
      {/* SECTION 1: AEVUM-INSPIRED ATMOSPHERIC HERO + OVERLAPPING FLOATING SEARCH BAR */}
      <section className="ah-hero">
        <div className="ah-hero-inner">
          <div className="ah-hero-grid">
            <div className="ah-hero-copy">
              <div className="ah-hero-kicker">
                <span className="ah-pulse-dot" />
                <span>Gujarat Certified Auto Marketplace</span>
              </div>
              <h1>Find Your Next Certified Car.</h1>
              <p>
                Transparent direct-owner deals across 50+ Gujarat cities. Every vehicle passes a 140-point diagnostic inspection with a 7-day return guarantee.
              </p>

              <div className="ah-hero-stats">
                <div>
                  <strong>140-Point</strong>
                  <span>Technical Check</span>
                </div>
                <span className="ah-stat-divider" />
                <div>
                  <strong>₹999 Hold</strong>
                  <span>100% Refundable</span>
                </div>
                <span className="ah-stat-divider" />
                <div>
                  <strong>0% Fee</strong>
                  <span>Direct Pricing</span>
                </div>
              </div>
            </div>

            <div className="ah-hero-visual" onClick={() => navigate("detail", heroCar)}>
              <img
                src={heroCar?.image || "/images/cars/bmw3.jpg"}
                alt={`${heroCar?.year} ${heroCar?.make} ${heroCar?.model}`}
                className="ah-hv-img"
              />
              <div className="ah-hv-card">
                <div>
                  <span className="ah-hv-tag">
                    <Icon name="shield" size={11} /> {heroCar?.inspectionScore || 99}/100 Certified
                  </span>
                  <strong>{heroCar?.year} {heroCar?.make} {heroCar?.model}</strong>
                  <small>{heroCar?.location} · {heroCar?.transmission} · {heroCar?.fuel}</small>
                </div>
                <div className="ah-hv-price">{formatPrice(heroCar?.price || 4200000)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING SEARCH & VALUATION BAR (Fits cleanly above the fold) */}
      <section className="ah-floating-console-wrap">
        <div className="ah-console-card">
          {/* Top Compact Mode Tabs */}
          <div className="ah-console-top">
            <div className="ah-console-tabs">
              <button
                className={`ah-ctab ${activeTab === "buy" ? "active" : ""}`}
                onClick={() => setActiveTab("buy")}
              >
                <Icon name="search" size={14} /> Buy Certified Car
              </button>
              <button
                className={`ah-ctab ${activeTab === "valuation" ? "active" : ""}`}
                onClick={() => setActiveTab("valuation")}
              >
                <Icon name="trending" size={14} /> Instant Valuation
              </button>
              <button className="ah-ctab" onClick={() => navigate("sell")}>
                <Icon name="plus" size={14} /> Sell Your Car
              </button>
            </div>

            {activeTab === "buy" && (
              <div className="ah-body-chips">
                {["All", "SUV", "Sedan", "Hatchback"].map(b => (
                  <button
                    key={b}
                    className={`ah-bchip ${selectedBodyType === b ? "active" : ""}`}
                    onClick={() => setSelectedBodyType(b)}
                  >
                    {b === "All" ? "All Types" : b}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Tab 1: Compact Single-Row Filter Bar */}
          {activeTab === "buy" && (
            <form className="ah-console-bar" onSubmit={handleLaunchBrowse}>
              <div className="ah-cb-field wide">
                <label>Search Model or City</label>
                <input
                  type="text"
                  placeholder="Creta, Camry, Thar, Ahmedabad..."
                  value={keyword}
                  onChange={e => setKeyword(e.target.value)}
                />
              </div>

              <div className="ah-cb-sep" />

              <div className="ah-cb-field">
                <label>Manufacturer</label>
                <select value={selectedBrand} onChange={e => setSelectedBrand(e.target.value)}>
                  <option value="All">All Brands</option>
                  {BRANDS.map(b => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div className="ah-cb-sep" />

              <div className="ah-cb-field">
                <label>Budget</label>
                <select value={selectedBudget} onChange={e => setSelectedBudget(e.target.value)}>
                  <option value="All">Any Budget</option>
                  <option value="under_10">Under ₹10 Lakh</option>
                  <option value="10_20">₹10 Lakh – ₹20 Lakh</option>
                  <option value="20_plus">₹20 Lakh & Above</option>
                </select>
              </div>

              <button type="submit" className="ah-cb-submit">
                Show {matchingCount} Cars <Icon name="arrowRight" size={14} />
              </button>
            </form>
          )}

          {/* Tab 2: Instant Valuation */}
          {activeTab === "valuation" && (
            <div className="ah-val-panel fade-in">
              <div className="ah-val-inputs">
                <div className="ah-cb-field">
                  <label>Brand</label>
                  <select value={valBrand} onChange={e => setValBrand(e.target.value)}>
                    {Object.keys(VALUATION_DATA).map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div className="ah-cb-field">
                  <label>Year</label>
                  <select value={valYear} onChange={e => setValYear(Number(e.target.value))}>
                    {[2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017].map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div className="ah-cb-field">
                  <label>Transmission</label>
                  <select value={valTrans} onChange={e => setValTrans(e.target.value)}>
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
                <div className="ah-val-km">
                  <div className="ah-vk-head">
                    <label>Odometer</label>
                    <span>{valKm.toLocaleString("en-IN")} km</span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="90000"
                    step="5000"
                    value={valKm}
                    onChange={e => setValKm(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="ah-val-output">
                <span>Estimated Market Value</span>
                <strong>₹{(estimatedValuation.low / 100000).toFixed(2)}L – ₹{(estimatedValuation.high / 100000).toFixed(2)}L</strong>
                <button onClick={() => navigate("sell")}>
                  Sell at This Price →
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: CLEAN MANUFACTURER LOGO STRIP */}
      <section className="ah-brands-strip">
        <div className="ah-section-inner">
          <div className="ah-brands-grid">
            {BRANDS.map(brand => (
              <button
                key={brand.name}
                className="ah-brand-tile"
                onClick={() => handleBrandSelect(brand.name)}
              >
                <div className="ah-bt-icon">
                  <BrandMark name={brand.name} size={28} />
                </div>
                <strong>{brand.name}</strong>
                <span>{brand.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED & HOT DEALS */}
      <section className="ah-shelf">
        <div className="ah-section-inner">
          <div className="ah-shelf-head">
            <div>
              <span className="ah-kicker">Featured Inventory</span>
              <h2>Hot Deals Across Gujarat</h2>
              <p>Inspected vehicles priced below market valuation with instant RC transfer.</p>
            </div>
            <button className="ah-view-all" onClick={() => navigate("browse")}>
              View All {cars.length} Cars <Icon name="arrowRight" size={14} />
            </button>
          </div>

          <div className="ah-cars-grid">
            {featuredCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: TOP SUVS */}
      <section className="ah-shelf surface">
        <div className="ah-section-inner">
          <div className="ah-shelf-head">
            <div>
              <span className="ah-kicker">High Ground Clearance</span>
              <h2>Popular SUVs & 4x4s</h2>
              <p>Highway-ready SUVs with verified service logs and warranty coverage.</p>
            </div>
            <button className="ah-view-all" onClick={() => { setBrowseFilters(p => ({ ...p, type: "SUV" })); navigate("browse"); }}>
              Browse All SUVs <Icon name="arrowRight" size={14} />
            </button>
          </div>

          <div className="ah-cars-grid">
            {suvs.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: 140-POINT INSPECTION BLUEPRINT */}
      <section className="ah-shelf">
        <div className="ah-section-inner">
          <div className="ah-shelf-head">
            <div>
              <span className="ah-kicker">Technical Transparency</span>
              <h2>140-Point Diagnostic Standard</h2>
              <p>Every listed vehicle passes a 5-stage mechanical and body-frame audit.</p>
            </div>
            <button className="ah-view-all" onClick={() => navigate("about")}>
              Inspection Methodology <Icon name="arrowRight" size={14} />
            </button>
          </div>

          <div className="ah-blueprint-card">
            <div className="ah-bp-nav">
              {INSPECTION_ZONES.map(zone => (
                <button
                  key={zone.id}
                  className={`ah-bp-tab ${activeZone.id === zone.id ? "active" : ""}`}
                  onClick={() => setActiveZone(zone)}
                >
                  <Icon name={zone.icon} size={16} />
                  <div>
                    <strong>{zone.title}</strong>
                    <span>{zone.points} Checkpoints</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="ah-bp-pane">
              <div className="ah-bp-pane-head">
                <div>
                  <h3>{activeZone.title}</h3>
                  <p>Performed by certified automotive engineers prior to listing approval.</p>
                </div>
                <span className="ah-bp-pass">{activeZone.points}/{activeZone.points} Passed</span>
              </div>

              <div className="ah-bp-checks">
                {activeZone.tests.map((test, idx) => (
                  <div key={idx} className="ah-bp-check">
                    <Icon name="check" size={14} color="#059669" />
                    <span>{test}</span>
                  </div>
                ))}
              </div>

              <div className="ah-bp-note">
                <Icon name="shield" size={15} color="#059669" />
                <span>Covered by our 6-month / 10,000 km Engine & Transmission Warranty.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: ELECTRIC & HIGH-MILEAGE COMMUTERS */}
      <section className="ah-shelf surface">
        <div className="ah-section-inner">
          <div className="ah-shelf-head">
            <div>
              <span className="ah-kicker">Eco & City Commuters</span>
              <h2>Electric & High-Efficiency Cars</h2>
              <p>Zero-emission EVs and fuel-efficient hatchbacks inspected for daily driving.</p>
            </div>
            <button className="ah-view-all" onClick={() => navigate("browse")}>
              Explore Inventory <Icon name="arrowRight" size={14} />
            </button>
          </div>

          <div className="ah-cars-grid">
            {commuters.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
