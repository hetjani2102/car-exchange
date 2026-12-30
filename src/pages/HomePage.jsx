import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { BRANDS, LOCATIONS, formatPrice } from "../data/cars";
import { CarCard } from "../components/CarCard";
import BrandMark from "../components/BrandMark";
import Icon from "../components/Icon";
import "./HomePage.css";

const BODY_TYPES = [
  {
    id: "SUV",
    label: "SUV",
    filterKey: "type",
    filterVal: "SUV",
    svg: (
      <svg viewBox="0 0 80 34" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 23h4m44 0h12c1.5 0 2.5-1 2.5-2.5v-4.2c0-1.2-.8-2.2-2-2.6l-11-2.7-8.5-7H22c-2.5 0-4.8 1.3-6 3.5L10 14H7.5A2.5 2.5 0 0 0 5 16.5V20.5A2.5 2.5 0 0 0 8 23Z" />
        <circle cx="19" cy="24" r="5" />
        <circle cx="58" cy="24" r="5" />
        <path d="M24 23h29M24 7h19l6.5 6.5H17.5L24 7Z" />
      </svg>
    )
  },
  {
    id: "Sedan",
    label: "Sedan",
    filterKey: "type",
    filterVal: "Sedan",
    svg: (
      <svg viewBox="0 0 80 34" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 23h5m46 0h12c1.4 0 2.5-1 2.5-2.4v-3.1c0-1.2-.8-2.2-2-2.6l-13-3.1L48 6.5H26c-2.6 0-5 1.3-6.5 3.4L13 14.5l-5.8 1.6A2.5 2.5 0 0 0 5.5 18.5V20.5A2.5 2.5 0 0 0 7 23Z" />
        <circle cx="19" cy="24" r="5" />
        <circle cx="59" cy="24" r="5" />
        <path d="M24 23h30M26 9h19l8 5.2H18.5L26 9Z" />
      </svg>
    )
  },
  {
    id: "Hatchback",
    label: "Hatchback",
    filterKey: "type",
    filterVal: "Hatchback",
    svg: (
      <svg viewBox="0 0 80 34" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 23h4m42 0h10c1.4 0 2.5-1 2.5-2.5v-3.5c0-1.1-.7-2.1-1.8-2.5l-9.5-2.8L49 6.5H25c-2.8 0-5 1.6-6.2 4.2L15 17l-4.5 1A2.3 2.3 0 0 0 8.5 20.2V21A2 2 0 0 0 10 23Z" />
        <circle cx="20" cy="24" r="5" />
        <circle cx="57" cy="24" r="5" />
        <path d="M25 23h27M26 9h20l6 5.5H20L26 9Z" />
      </svg>
    )
  },
  {
    id: "Electric",
    label: "Electric EV",
    filterKey: "fuel",
    filterVal: "Electric",
    svg: (
      <svg viewBox="0 0 80 34" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 23h5m44 0h11c1.4 0 2.5-1 2.5-2.4v-3.4c0-1.2-.8-2.2-2-2.6l-11-3L49 6.5H24c-2.5 0-4.8 1.3-6 3.5L12 15l-4.5 1.4A2.4 2.4 0 0 0 6 18.7V20.6A2.4 2.4 0 0 0 9 23Z" />
        <circle cx="19" cy="24" r="5" />
        <circle cx="58" cy="24" r="5" />
        <path d="M24 23h29M39 10l-3 5h4l-3 5" />
      </svg>
    )
  },
  {
    id: "Luxury",
    label: "Luxury",
    filterKey: "budget",
    filterVal: "20_plus",
    svg: (
      <svg viewBox="0 0 80 34" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 23h5m48 0h13c1.5 0 2.5-1 2.5-2.4v-2.6c0-1.3-.9-2.4-2.2-2.7l-14-3.1-9.3-5.7H25c-3 0-5.8 1.4-7.5 3.8L12 14.8l-5.8 1.4A2.3 2.3 0 0 0 4.5 18.5v2A2.5 2.5 0 0 0 6 23Z" />
        <circle cx="18" cy="24" r="5" />
        <circle cx="60" cy="24" r="5" />
        <path d="M23 23h32M25 9h21l9 5.5H17.5L25 9Z" />
      </svg>
    )
  },
  {
    id: "Automatic",
    label: "Automatic",
    filterKey: "transmission",
    filterVal: "Automatic",
    svg: (
      <svg viewBox="0 0 80 34" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 23h4m44 0h11c1.4 0 2.5-1 2.5-2.5v-3.5c0-1.2-.8-2.2-2-2.6l-11.5-2.8L47 6.5H23c-2.5 0-4.8 1.4-6 3.6L11 15l-4.5 1.3A2.4 2.4 0 0 0 5 18.6v2A2.4 2.4 0 0 0 8 23Z" />
        <circle cx="18" cy="24" r="5" />
        <circle cx="58" cy="24" r="5" />
        <path d="M23 23h30M24 9h20l7.5 5.5H18.5L24 9Z" />
      </svg>
    )
  }
];

const GUJARAT_HUBS = [
  {
    city: "Ahmedabad",
    hubName: "SG Highway Flagship Hub",
    address: "Opp. Iscon Mega Mall, Bodakdev, Ahmedabad",
    phone: "(079) 4000 8899",
    rating: "4.9",
    badge: "HQ Hub"
  },
  {
    city: "Surat",
    hubName: "Surat Ring Road Studio",
    address: "Dumas Cross Road, Piplod, Surat",
    phone: "(0261) 4000 7722",
    rating: "4.8",
    badge: "Top Rated"
  },
  {
    city: "Vadodara",
    hubName: "Alkapuri Inspection Center",
    address: "RC Dutt Road, Alkapuri, Vadodara",
    phone: "(0265) 4000 6611",
    rating: "4.8",
    badge: "140-Pt Bay"
  },
  {
    city: "Rajkot",
    hubName: "150ft Ring Road Lounge",
    address: "Nana Mava Circle, 150ft Ring Rd, Rajkot",
    phone: "(0281) 4000 5500",
    rating: "4.7",
    badge: "Express RC"
  }
];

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
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedModel, setSelectedModel] = useState("All");

  // Valuation Calculator
  const [valBrand, setValBrand] = useState("Hyundai");
  const [valYear, setValYear] = useState(2021);
  const [valKm, setValKm] = useState(35000);
  const [valTrans, setValTrans] = useState("Automatic");

  // Inspection Tab
  const [activeZone, setActiveZone] = useState(INSPECTION_ZONES[0]);

  const availableModels = useMemo(() => {
    const subset = selectedBrand === "All"
      ? cars
      : cars.filter(c => c.make === selectedBrand);
    return Array.from(new Set(subset.map(c => c.model)));
  }, [cars, selectedBrand]);

  const matchingCount = useMemo(() => {
    return cars.filter(c => {
      if (c.status === "Paused" || c.status === "Sold") return false;
      if (keyword) {
        const txt = `${c.make} ${c.model} ${c.location} ${c.fuel}`.toLowerCase();
        if (!txt.includes(keyword.toLowerCase())) return false;
      }
      if (selectedLocation !== "All" && c.location !== selectedLocation) return false;
      if (selectedBodyType !== "All" && c.type !== selectedBodyType) return false;
      if (selectedBrand !== "All" && c.make !== selectedBrand) return false;
      if (selectedModel !== "All" && c.model !== selectedModel) return false;
      if (selectedBudget === "under_10" && c.price > 1000000) return false;
      if (selectedBudget === "10_20" && (c.price < 1000000 || c.price > 2000000)) return false;
      if (selectedBudget === "20_plus" && c.price < 2000000) return false;
      return true;
    }).length;
  }, [cars, keyword, selectedLocation, selectedBodyType, selectedBrand, selectedModel, selectedBudget]);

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
      search: selectedModel !== "All" ? selectedModel : keyword,
      location: selectedLocation,
      type: selectedBodyType,
      budget: selectedBudget,
      make: selectedBrand
    }));
    navigate("browse");
  };

  const handleBodyTileClick = (tile) => {
    setBrowseFilters({
      search: "",
      type: tile.filterKey === "type" ? tile.filterVal : "All",
      make: "All",
      budget: tile.filterKey === "budget" ? tile.filterVal : "All",
      fuel: tile.filterKey === "fuel" ? tile.filterVal : "All",
      transmission: tile.filterKey === "transmission" ? tile.filterVal : "All",
      location: "All"
    });
    navigate("browse");
  };

  const handleHubSelect = (city) => {
    setBrowseFilters({
      search: "",
      type: "All",
      make: "All",
      budget: "All",
      location: city
    });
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

          {/* Tab 1: CarObvious-inspired Multi-Field Filter Bar */}
          {activeTab === "buy" && (
            <form className="ah-console-bar" onSubmit={handleLaunchBrowse}>
              <div className="ah-cb-field">
                <label><Icon name="mapPin" size={11} color="#2563eb" /> Gujarat Hub</label>
                <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)}>
                  {LOCATIONS.map(loc => (
                    <option key={loc} value={loc}>{loc === "All" ? "All Gujarat Cities" : loc}</option>
                  ))}
                </select>
              </div>

              <div className="ah-cb-sep" />

              <div className="ah-cb-field">
                <label><Icon name="car" size={11} color="#2563eb" /> Manufacturer</label>
                <select
                  value={selectedBrand}
                  onChange={e => {
                    setSelectedBrand(e.target.value);
                    setSelectedModel("All");
                  }}
                >
                  <option value="All">All Brands</option>
                  {BRANDS.map(b => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div className="ah-cb-sep" />

              <div className="ah-cb-field">
                <label><Icon name="layers" size={11} color="#2563eb" /> Select Model</label>
                <select value={selectedModel} onChange={e => setSelectedModel(e.target.value)}>
                  <option value="All">All Models</option>
                  {availableModels.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div className="ah-cb-sep" />

              <div className="ah-cb-field">
                <label>Budget Range</label>
                <select value={selectedBudget} onChange={e => setSelectedBudget(e.target.value)}>
                  <option value="All">Any Budget</option>
                  <option value="under_10">Under ₹10 Lakh</option>
                  <option value="10_20">₹10 Lakh – ₹20 Lakh</option>
                  <option value="20_plus">₹20 Lakh & Above</option>
                </select>
              </div>

              <div className="ah-cb-sep" />

              <div className="ah-cb-field wide">
                <label>Keyword</label>
                <input
                  type="text"
                  placeholder="Diesel, Sunroof, EV..."
                  value={keyword}
                  onChange={e => setKeyword(e.target.value)}
                />
              </div>

              <button type="submit" className="ah-cb-submit ah-skew-btn">
                <span>Search {matchingCount} Cars ↗</span>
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

      {/* SECTION 2: SEARCH BY BODY TYPE (CarObvious-inspired silhouette strip) */}
      <section className="ah-bodytype-section">
        <div className="ah-section-inner">
          <div className="ah-shelf-head compact">
            <div>
              <span className="ah-kicker">Vehicle Categories</span>
              <h2 className="ah-twotone-heading">
                Search By <span className="ah-blue-word">Body Type</span>
              </h2>
              <div className="ah-track-underline" />
            </div>
            <button className="ah-view-all ah-skew-outline" onClick={() => navigate("browse")}>
              <span>Browse Full Catalog ↗</span>
            </button>
          </div>

          <div className="ah-bodytypes-grid">
            {BODY_TYPES.map(tile => {
              const count = cars.filter(c => {
                if (c.status === "Paused" || c.status === "Sold") return false;
                if (tile.filterKey === "type") return c.type === tile.filterVal;
                if (tile.filterKey === "fuel") return c.fuel === tile.filterVal;
                if (tile.filterKey === "transmission") return c.transmission === tile.filterVal;
                if (tile.filterKey === "budget") return c.price >= 2000000;
                return true;
              }).length;
              return (
                <button
                  key={tile.id}
                  type="button"
                  className="ah-bodytype-tile"
                  onClick={() => handleBodyTileClick(tile)}
                >
                  <div className="ah-btt-svg">{tile.svg}</div>
                  <strong>{tile.label}</strong>
                  <span>{count} available</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2B: CLEAN MANUFACTURER LOGO STRIP */}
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
              <h2 className="ah-twotone-heading">
                Hot Deals <span className="ah-blue-word">Across Gujarat</span>
              </h2>
              <div className="ah-track-underline" />
              <p>Inspected vehicles priced below market valuation with instant RC transfer.</p>
            </div>
            <button className="ah-view-all ah-skew-outline" onClick={() => navigate("browse")}>
              <span>View All {cars.length} Cars ↗</span>
            </button>
          </div>

          <div className="ah-cars-grid">
            {featuredCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3B: VERIFIED REGIONAL HUBS (CarObvious-inspired dealership showcase) */}
      <section className="ah-shelf surface">
        <div className="ah-section-inner">
          <div className="ah-shelf-head">
            <div>
              <span className="ah-kicker">Certified Inspection Centers</span>
              <h2 className="ah-twotone-heading">
                Top Performing <span className="ah-blue-word">Gujarat Hubs</span>
              </h2>
              <div className="ah-track-underline" />
              <p>Visit any physical hub for live 140-point inspections, test drives, and instant RC paperwork.</p>
            </div>
            <button className="ah-view-all ah-skew-outline" onClick={() => navigate("contact")}>
              <span>All Hub Locations ↗</span>
            </button>
          </div>

          <div className="ah-hubs-grid">
            {GUJARAT_HUBS.map(hub => {
              const cityCars = cars.filter(c => c.location === hub.city && c.status !== "Paused" && c.status !== "Sold").length;
              return (
                <div key={hub.city} className="ah-hub-card">
                  <div className="ah-hc-badge-row">
                    <span className="ah-hc-city-code">{hub.city.slice(0, 3).toUpperCase()}</span>
                    <span className="ah-hc-pill">{hub.badge} · ★ {hub.rating}</span>
                  </div>
                  <div className="ah-hc-body">
                    <h3>{hub.hubName}</h3>
                    <p><Icon name="mapPin" size={12} color="#2563eb" /> {hub.address}</p>
                    <div className="ah-hc-meta">
                      <span><Icon name="phone" size={12} /> {hub.phone}</span>
                      <strong>{cityCars} verified cars</strong>
                    </div>
                  </div>
                  <button type="button" className="ah-hc-cta" onClick={() => handleHubSelect(hub.city)}>
                    <span>View {hub.city} Inventory ↗</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: TOP SUVS */}
      <section className="ah-shelf">
        <div className="ah-section-inner">
          <div className="ah-shelf-head">
            <div>
              <span className="ah-kicker">High Ground Clearance</span>
              <h2 className="ah-twotone-heading">
                Popular <span className="ah-blue-word">SUVs & 4x4s</span>
              </h2>
              <div className="ah-track-underline" />
              <p>Highway-ready SUVs with verified service logs and warranty coverage.</p>
            </div>
            <button className="ah-view-all ah-skew-outline" onClick={() => { setBrowseFilters(p => ({ ...p, type: "SUV" })); navigate("browse"); }}>
              <span>Browse All SUVs ↗</span>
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
      <section className="ah-shelf surface">
        <div className="ah-section-inner">
          <div className="ah-shelf-head">
            <div>
              <span className="ah-kicker">Technical Transparency</span>
              <h2 className="ah-twotone-heading">
                140-Point <span className="ah-blue-word">Diagnostic Standard</span>
              </h2>
              <div className="ah-track-underline" />
              <p>Every listed vehicle passes a 5-stage mechanical and body-frame audit.</p>
            </div>
            <button className="ah-view-all ah-skew-outline" onClick={() => navigate("about")}>
              <span>Inspection Methodology ↗</span>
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
      <section className="ah-shelf">
        <div className="ah-section-inner">
          <div className="ah-shelf-head">
            <div>
              <span className="ah-kicker">Eco & City Commuters</span>
              <h2 className="ah-twotone-heading">
                Electric & <span className="ah-blue-word">High-Efficiency Cars</span>
              </h2>
              <div className="ah-track-underline" />
              <p>Zero-emission EVs and fuel-efficient hatchbacks inspected for daily driving.</p>
            </div>
            <button className="ah-view-all ah-skew-outline" onClick={() => navigate("browse")}>
              <span>Explore Inventory ↗</span>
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
