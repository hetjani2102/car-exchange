import { useState, useMemo, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { MAKES, TYPES, FUELS, TRANSMISSIONS, LOCATIONS, SORT_OPTIONS } from "../data/cars";
import { CarCard, CarCardList } from "../components/CarCard";
import BrandMark from "../components/BrandMark";
import Icon from "../components/Icon";
import "./BrowsePage.css";

const PRICE_BUCKETS = [
  { min: 0, max: 10, label: "<10L" },
  { min: 10, max: 15, label: "10-15L" },
  { min: 15, max: 20, label: "15-20L" },
  { min: 20, max: 30, label: "20-30L" },
  { min: 30, max: 55, label: "30L+" }
];

export default function BrowsePage() {
  const { cars, browseFilters, setBrowseFilters, navigate, goBack } = useApp();
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState(browseFilters.search || "");
  const [showAllBrands, setShowAllBrands] = useState(false);

  const [filters, setFilters] = useState({
    type: browseFilters.type || "All",
    make: browseFilters.make || "All",
    fuel: browseFilters.fuel || "All",
    transmission: browseFilters.transmission || "All",
    location: browseFilters.location || "All",
    budget: browseFilters.budget || "All",
    minPrice: 5,
    maxPrice: 55,
    verifiedOnly: true
  });
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Sync external filters from Navbar / HomePage
  useEffect(() => {
    setFilters(f => ({
      ...f,
      make: browseFilters.make || f.make,
      type: browseFilters.type || f.type,
      location: browseFilters.location || f.location,
      budget: browseFilters.budget || f.budget,
      fuel: browseFilters.fuel || f.fuel,
      transmission: browseFilters.transmission || f.transmission
    }));
    if (browseFilters.search !== undefined && browseFilters.search !== "") {
      setSearch(browseFilters.search);
    }
  }, [browseFilters]);

  const setF = (k, v) => setFilters(f => ({ ...f, [k]: v }));

  // Dynamic price histogram counts from inventory
  const histogramCounts = useMemo(() => {
    const counts = PRICE_BUCKETS.map(b =>
      cars.filter(c => {
        const lakhs = c.price / 100000;
        return lakhs >= b.min && lakhs < b.max;
      }).length
    );
    const maxCount = Math.max(...counts, 1);
    return counts.map((c, idx) => ({
      ...PRICE_BUCKETS[idx],
      count: c,
      heightPct: Math.max(18, Math.round((c / maxCount) * 100)),
      inRange: PRICE_BUCKETS[idx].max > filters.minPrice && PRICE_BUCKETS[idx].min < filters.maxPrice
    }));
  }, [cars, filters.minPrice, filters.maxPrice]);

  const filtered = useMemo(() => {
    return cars.filter(car => {
      if (car.status === "Paused" || car.status === "Sold") return false;
      if (search) {
        const text = `${car.make} ${car.model} ${car.year} ${car.location} ${car.color} ${car.fuel} ${car.transmission}`.toLowerCase();
        if (!text.includes(search.toLowerCase())) return false;
      }

      if (filters.type !== "All" && car.type !== filters.type) return false;
      if (filters.make !== "All" && car.make !== filters.make) return false;
      if (filters.fuel !== "All" && car.fuel !== filters.fuel) return false;
      if (filters.transmission !== "All" && car.transmission !== filters.transmission) return false;
      if (filters.location !== "All" && car.location !== filters.location) return false;
      if (filters.verifiedOnly && !car.verified) return false;

      if (filters.budget === "under_10" && car.price > 1000000) return false;
      if (filters.budget === "10_20" && (car.price < 1000000 || car.price > 2000000)) return false;
      if (filters.budget === "20_plus" && car.price < 2000000) return false;

      const priceLakhs = car.price / 100000;
      if (priceLakhs < filters.minPrice || priceLakhs > filters.maxPrice) return false;

      return true;
    }).sort((a, b) => {
      if (sort === "price_asc") return a.price - b.price;
      if (sort === "price_desc") return b.price - a.price;
      if (sort === "km_asc") return a.km - b.km;
      if (sort === "year_desc") return b.year - a.year;
      return b.id - a.id;
    });
  }, [cars, filters, sort, search]);

  const resetFilters = () => {
    setFilters({
      type: "All",
      make: "All",
      fuel: "All",
      transmission: "All",
      location: "All",
      budget: "All",
      minPrice: 5,
      maxPrice: 55,
      verifiedOnly: false
    });
    setSearch("");
    setBrowseFilters({ search: "", type: "All", make: "All", budget: "All", location: "All" });
  };

  const activeFilterTags = useMemo(() => {
    const tags = [];
    if (search) tags.push({ label: `"${search}"`, clear: () => setSearch("") });
    if (filters.verifiedOnly) tags.push({ label: "140-Pt Inspected", clear: () => setF("verifiedOnly", false) });
    if (filters.make !== "All") tags.push({ label: filters.make, clear: () => setF("make", "All") });
    if (filters.type !== "All") tags.push({ label: filters.type, clear: () => setF("type", "All") });
    if (filters.fuel !== "All") tags.push({ label: filters.fuel, clear: () => setF("fuel", "All") });
    if (filters.transmission !== "All") tags.push({ label: filters.transmission, clear: () => setF("transmission", "All") });
    if (filters.location !== "All") tags.push({ label: filters.location, clear: () => setF("location", "All") });
    if (filters.budget !== "All") {
      const bMap = { under_10: "Under ₹10L", "10_20": "₹10L – ₹20L", "20_plus": "₹20L+" };
      tags.push({ label: bMap[filters.budget] || filters.budget, clear: () => setF("budget", "All") });
    }
    if (filters.minPrice > 5 || filters.maxPrice < 55) {
      tags.push({ label: `₹${filters.minPrice}L – ₹${filters.maxPrice}L`, clear: () => { setF("minPrice", 5); setF("maxPrice", 55); } });
    }
    return tags;
  }, [filters, search]);

  const displayedMakes = showAllBrands ? MAKES : MAKES.slice(0, 7);

  return (
    <div className="browse-page autohunt-workspace page-enter">
      {/* AUTO.HUNT SUB-HEADER ACTION STRIP */}
      <div className="ah-subheader">
        <div className="ah-subheader-inner">
          <div className="ah-sub-left">
            <button className="top-back-pill" onClick={goBack} title="Go back">
              <Icon name="arrowLeft" size={13} /> Back
            </button>

            {/* Segmented Mode / Quick Body Pills */}
            <div className="ah-segmented-pills">
              {[
                { label: "All Cars", key: "type", val: "All" },
                { label: "SUV", key: "type", val: "SUV" },
                { label: "Sedan", key: "type", val: "Sedan" },
                { label: "Hatchback", key: "type", val: "Hatchback" }
              ].map(seg => (
                <button
                  key={seg.val}
                  className={`ah-seg-btn ${filters.type === seg.val ? "active" : ""}`}
                  onClick={() => setF("type", seg.val)}
                >
                  {seg.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center Search Bar */}
          <div className="ah-sub-search">
            <Icon name="search" size={15} />
            <input
              placeholder="Find car here (e.g. Creta, Swift, Thar, Automatic)..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button className="search-clear-btn" onClick={() => setSearch("")}>
                <Icon name="x" size={13} />
              </button>
            )}
          </div>

          {/* Right Controls */}
          <div className="ah-sub-right">
            <button
              className={`filter-mobile-btn ${activeFilterTags.length > 0 ? "active" : ""}`}
              onClick={() => setFiltersOpen(o => !o)}
            >
              <Icon name="filter" size={15} />
              Filter {activeFilterTags.length > 0 && <span className="f-count">{activeFilterTags.length}</span>}
            </button>

            <div className="ah-sort-box">
              <span>Sort by:</span>
              <select value={sort} onChange={e => setSort(e.target.value)}>
                {SORT_OPTIONS.map(s => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN WORKSPACE GRID */}
      <div className="browse-layout">
        {/* LEFT FILTER SIDEBAR (Auto.Hunt Style) */}
        <aside className={`browse-sidebar ah-sidebar ${filtersOpen ? "open" : ""}`}>
          <div className="sidebar-header">
            <span className="sidebar-title">Filter</span>
            <button className="reset-all-btn" onClick={resetFilters}>
              Reset
            </button>
          </div>

          {/* Certified / Free Test Drive Switch */}
          <div className="ah-switch-row" onClick={() => setF("verifiedOnly", !filters.verifiedOnly)}>
            <div className="ah-switch-info">
              <Icon name="shield" size={15} color="#2563eb" />
              <div>
                <strong>140-Pt Inspected</strong>
                <small>Free Home Test Drive</small>
              </div>
            </div>
            <div className={`ah-pill-switch ${filters.verifiedOnly ? "on" : ""}`}>
              <div className="ah-pill-knob" />
            </div>
          </div>

          {/* Brand Checklist with Logos */}
          <div className="filter-group">
            <label className="fg-label">Brand</label>
            <div className="ah-brand-list">
              {displayedMakes.map(make => {
                const active = filters.make === make;
                return (
                  <button
                    key={make}
                    type="button"
                    className={`ah-brand-item ${active ? "active" : ""}`}
                    onClick={() => setF("make", make)}
                  >
                    <span className="ah-brand-left">
                      <BrandMark name={make} size={22} />
                      <span>{make === "All" ? "All Brands" : make}</span>
                    </span>
                    <span className={`ah-checkbox ${active ? "checked" : ""}`}>
                      {active && "✓"}
                    </span>
                  </button>
                );
              })}
            </div>
            {MAKES.length > 7 && (
              <button
                type="button"
                className="ah-more-brands-btn"
                onClick={() => setShowAllBrands(s => !s)}
              >
                {showAllBrands ? "Show Fewer Brands ↑" : `More Brands (${MAKES.length - 7}) ↓`}
              </button>
            )}
          </div>

          {/* Price Range Histogram + Slider */}
          <div className="filter-group">
            <div className="fg-label-row">
              <label className="fg-label">Price Range</label>
              <span className="fg-val-badge">₹{filters.minPrice}L – ₹{filters.maxPrice}L</span>
            </div>

            <div className="ah-histogram">
              {histogramCounts.map(b => (
                <div key={b.label} className="ah-hist-col" title={`${b.count} cars (${b.label})`}>
                  <div
                    className={`ah-hist-bar ${b.inRange ? "active" : ""}`}
                    style={{ height: `${b.heightPct}%` }}
                  />
                </div>
              ))}
            </div>

            <div className="ah-sliders-wrap">
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={filters.minPrice}
                onChange={e => setF("minPrice", Math.min(Number(e.target.value), filters.maxPrice - 2))}
                className="ah-range-slider"
                title="Minimum Price (Lakhs)"
              />
              <input
                type="range"
                min="10"
                max="55"
                step="1"
                value={filters.maxPrice}
                onChange={e => setF("maxPrice", Math.max(Number(e.target.value), filters.minPrice + 2))}
                className="ah-range-slider"
                title="Maximum Price (Lakhs)"
              />
            </div>

            <div className="ah-price-boxes">
              <div className="ah-pbox">₹{filters.minPrice} Lakh</div>
              <span>–</span>
              <div className="ah-pbox">₹{filters.maxPrice} Lakh</div>
            </div>
          </div>

          {/* Fuel Type */}
          <div className="filter-group">
            <label className="fg-label">Fuel Type</label>
            <div className="fg-chips">
              {FUELS.map(f => (
                <button
                  key={f}
                  className={`fg-chip ${filters.fuel === f ? "active" : ""}`}
                  onClick={() => setF("fuel", f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Transmission */}
          <div className="filter-group">
            <label className="fg-label">Transmission</label>
            <div className="fg-chips">
              {TRANSMISSIONS.map(t => (
                <button
                  key={t}
                  className={`fg-chip ${filters.transmission === t ? "active" : ""}`}
                  onClick={() => setF("transmission", t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Hub City */}
          <div className="filter-group">
            <label className="fg-label">Inspection Hub City</label>
            <select
              className="sidebar-select"
              value={filters.location}
              onChange={e => setF("location", e.target.value)}
            >
              {LOCATIONS.map(l => (
                <option key={l} value={l}>{l === "All" ? "All Gujarat Cities" : `${l} Hub`}</option>
              ))}
            </select>
          </div>

          <button className="sidebar-close-btn" onClick={() => setFiltersOpen(false)}>
            Show {filtered.length} Matching Cars
          </button>
        </aside>

        {/* MAIN INVENTORY RESULTS */}
        <div className="browse-main">
          {/* Auto.Hunt Results Count + Inline Filter Chips Bar */}
          <div className="ah-results-header">
            <div className="ah-results-title-wrap">
              <h1>{filtered.length} {filtered.length === 1 ? "Car" : "Cars"} Found</h1>
              {activeFilterTags.length > 0 && (
                <div className="ah-inline-chips">
                  {activeFilterTags.map((tag, i) => (
                    <span key={i} className="ah-filter-chip">
                      {tag.label}
                      <button onClick={tag.clear} title="Remove filter">
                        <Icon name="x" size={11} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="view-switch">
              <button
                className={`vs-btn ${view === "grid" ? "active" : ""}`}
                onClick={() => setView("grid")}
                title="Grid View"
              >
                <Icon name="grid" size={16} />
              </button>
              <button
                className={`vs-btn ${view === "list" ? "active" : ""}`}
                onClick={() => setView("list")}
                title="List View"
              >
                <Icon name="list" size={16} />
              </button>
            </div>
          </div>

          {/* Cars Display Grid / List */}
          {filtered.length === 0 ? (
            <div className="browse-empty">
              <div className="be-icon">🔍</div>
              <h3>No matching cars found</h3>
              <p>Try expanding your price range or resetting filters to explore more certified cars.</p>
              <button className="be-reset-btn" onClick={resetFilters}>
                Reset All Filters
              </button>
            </div>
          ) : view === "grid" ? (
            <div className="browse-grid">
              {filtered.map(car => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="browse-list">
              {filtered.map(car => (
                <CarCardList key={car.id} car={car} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
