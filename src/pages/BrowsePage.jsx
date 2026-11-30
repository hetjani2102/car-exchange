import { useState, useMemo, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { MAKES, TYPES, FUELS, TRANSMISSIONS, LOCATIONS, SORT_OPTIONS } from "../data/cars";
import { CarCard, CarCardList } from "../components/CarCard";
import Icon from "../components/Icon";
import "./BrowsePage.css";

export default function BrowsePage() {
  const { cars, browseFilters, setBrowseFilters, navigate, goBack } = useApp();
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState(browseFilters.search || "");
  const [filters, setFilters] = useState({
    type: browseFilters.type || "All",
    make: browseFilters.make || "All",
    fuel: "All",
    transmission: "All",
    location: browseFilters.location || "All",
    budget: browseFilters.budget || "All",
    minPrice: "",
    maxPrice: "",
    verifiedOnly: false
  });
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Sync external filters
  useEffect(() => {
    if (browseFilters.make && browseFilters.make !== "All") {
      setFilters(f => ({ ...f, make: browseFilters.make }));
    }
    if (browseFilters.type && browseFilters.type !== "All") {
      setFilters(f => ({ ...f, type: browseFilters.type }));
    }
    if (browseFilters.location && browseFilters.location !== "All") {
      setFilters(f => ({ ...f, location: browseFilters.location }));
    }
    if (browseFilters.budget && browseFilters.budget !== "All") {
      setFilters(f => ({ ...f, budget: browseFilters.budget }));
    }
    if (browseFilters.search) {
      setSearch(browseFilters.search);
    }
  }, [browseFilters]);

  const setF = (k, v) => setFilters(f => ({ ...f, [k]: v }));

  const filtered = useMemo(() => {
    return cars.filter(car => {
      // Search text match
      if (search) {
        const text = `${car.make} ${car.model} ${car.year} ${car.location} ${car.color} ${car.fuel} ${car.transmission}`.toLowerCase();
        if (!text.includes(search.toLowerCase())) return false;
      }

      // Dropdown filters
      if (filters.type !== "All" && car.type !== filters.type) return false;
      if (filters.make !== "All" && car.make !== filters.make) return false;
      if (filters.fuel !== "All" && car.fuel !== filters.fuel) return false;
      if (filters.transmission !== "All" && car.transmission !== filters.transmission) return false;
      if (filters.location !== "All" && car.location !== filters.location) return false;
      if (filters.verifiedOnly && !car.verified) return false;

      // Budget presets
      if (filters.budget === "under_10" && car.price > 1000000) return false;
      if (filters.budget === "10_20" && (car.price < 1000000 || car.price > 2000000)) return false;
      if (filters.budget === "20_plus" && car.price < 2000000) return false;

      // Custom numeric price filters
      if (filters.minPrice && car.price < Number(filters.minPrice) * 100000) return false;
      if (filters.maxPrice && car.price > Number(filters.maxPrice) * 100000) return false;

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
      minPrice: "",
      maxPrice: "",
      verifiedOnly: false
    });
    setSearch("");
    setBrowseFilters({ search: "", type: "All", make: "All", budget: "All", location: "All" });
  };

  const activeFilterTags = useMemo(() => {
    const tags = [];
    if (search) tags.push({ label: `Search: "${search}"`, clear: () => setSearch("") });
    if (filters.make !== "All") tags.push({ label: filters.make, clear: () => setF("make", "All") });
    if (filters.type !== "All") tags.push({ label: filters.type, clear: () => setF("type", "All") });
    if (filters.fuel !== "All") tags.push({ label: filters.fuel, clear: () => setF("fuel", "All") });
    if (filters.transmission !== "All") tags.push({ label: filters.transmission, clear: () => setF("transmission", "All") });
    if (filters.location !== "All") tags.push({ label: filters.location, clear: () => setF("location", "All") });
    if (filters.verifiedOnly) tags.push({ label: "Verified Only", clear: () => setF("verifiedOnly", false) });
    if (filters.budget !== "All") {
      const bMap = { under_10: "Under ₹10L", "10_20": "₹10L - ₹20L", "20_plus": "₹20L+" };
      tags.push({ label: bMap[filters.budget] || filters.budget, clear: () => setF("budget", "All") });
    }
    return tags;
  }, [filters, search]);

  return (
    <div className="browse-page page-enter">
      {/* TOP HEADER */}
      <div className="browse-header">
        <div className="browse-header-inner">
          <div>
            <div className="page-nav-crumb">
              <button className="top-back-pill" onClick={goBack} title="Go back to previous page">
                <Icon name="arrowLeft" size={13} /> Back
              </button>
              <span className="crumb-sep">/</span>
              <button className="crumb-link" onClick={() => navigate("home")}>Home</button>
              <span className="crumb-sep">/</span>
              <span className="crumb-current">All Certified Cars ({filtered.length})</span>
            </div>
            <h1>Certified Pre-Owned Inventory</h1>
            <p>Every car includes 140-point inspection check, verified title, and test drive booking</p>
          </div>

          <div className="browse-top-controls">
            <div className="browse-search-box">
              <Icon name="search" size={16} />
              <input
                placeholder="Search make, model, city..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button className="search-clear-btn" onClick={() => setSearch("")}>
                  <Icon name="x" size={13} />
                </button>
              )}
            </div>

            <button
              className={`filter-mobile-btn ${activeFilterTags.length > 0 ? "active" : ""}`}
              onClick={() => setFiltersOpen(o => !o)}
            >
              <Icon name="filter" size={15} />
              Filters {activeFilterTags.length > 0 && <span className="f-count">{activeFilterTags.length}</span>}
            </button>
          </div>
        </div>
      </div>

      <div className="browse-layout">
        {/* SIDEBAR FILTER PANEL */}
        <aside className={`browse-sidebar ${filtersOpen ? "open" : ""}`}>
          <div className="sidebar-header">
            <span className="sidebar-title">
              <Icon name="filter" size={16} /> Filter Inventory
            </span>
            {activeFilterTags.length > 0 && (
              <button className="reset-all-btn" onClick={resetFilters}>
                Reset All
              </button>
            )}
          </div>

          {/* 140-Point Inspection Toggle */}
          <div className="filter-group verified-toggle-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={filters.verifiedOnly}
                onChange={e => setF("verifiedOnly", e.target.checked)}
              />
              <span className="toggle-custom" />
              <span className="toggle-text">
                <strong>Certified Only</strong>
                <small>140-Point Inspected & Verified</small>
              </span>
            </label>
          </div>

          {/* Body Style */}
          <div className="filter-group">
            <label className="fg-label">Body Style</label>
            <div className="fg-chips">
              {TYPES.map(t => (
                <button
                  key={t}
                  className={`fg-chip ${filters.type === t ? "active" : ""}`}
                  onClick={() => setF("type", t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Brand / Make */}
          <div className="filter-group">
            <label className="fg-label">Brand / Make</label>
            <select
              className="sidebar-select"
              value={filters.make}
              onChange={e => setF("make", e.target.value)}
            >
              {MAKES.map(m => (
                <option key={m} value={m}>{m === "All" ? "All Brands" : m}</option>
              ))}
            </select>
          </div>

          {/* Quick Budget */}
          <div className="filter-group">
            <label className="fg-label">Budget Segment</label>
            <div className="fg-chips">
              <button
                className={`fg-chip ${filters.budget === "All" ? "active" : ""}`}
                onClick={() => setF("budget", "All")}
              >
                All
              </button>
              <button
                className={`fg-chip ${filters.budget === "under_10" ? "active" : ""}`}
                onClick={() => setF("budget", "under_10")}
              >
                Under ₹10L
              </button>
              <button
                className={`fg-chip ${filters.budget === "10_20" ? "active" : ""}`}
                onClick={() => setF("budget", "10_20")}
              >
                ₹10L – ₹20L
              </button>
              <button
                className={`fg-chip ${filters.budget === "20_plus" ? "active" : ""}`}
                onClick={() => setF("budget", "20_plus")}
              >
                ₹20L+
              </button>
            </div>
          </div>

          {/* Custom Price Range in Lakhs */}
          <div className="filter-group">
            <label className="fg-label">Price Range (₹ Lakh)</label>
            <div className="range-row">
              <input
                className="range-input"
                placeholder="Min Lakh"
                value={filters.minPrice}
                onChange={e => setF("minPrice", e.target.value)}
              />
              <span className="range-dash">–</span>
              <input
                className="range-input"
                placeholder="Max Lakh"
                value={filters.maxPrice}
                onChange={e => setF("maxPrice", e.target.value)}
              />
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

          {/* Location */}
          <div className="filter-group">
            <label className="fg-label">Location (City)</label>
            <select
              className="sidebar-select"
              value={filters.location}
              onChange={e => setF("location", e.target.value)}
            >
              {LOCATIONS.map(l => (
                <option key={l} value={l}>{l === "All" ? "All Gujarat Cities" : l}</option>
              ))}
            </select>
          </div>

          {/* Mobile close button */}
          <button className="sidebar-close-btn" onClick={() => setFiltersOpen(false)}>
            Apply Filters ({filtered.length} Cars)
          </button>
        </aside>

        {/* MAIN RESULTS AREA */}
        <main className="browse-main">
          {/* Active Tags & Sort Bar */}
          <div className="results-toolbar">
            <div className="results-count">
              Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? "car" : "cars"} available
            </div>

            <div className="results-actions">
              {/* Sort selector */}
              <div className="sort-wrap">
                <label>Sort by:</label>
                <select value={sort} onChange={e => setSort(e.target.value)}>
                  {SORT_OPTIONS.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>

              {/* View switch */}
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
          </div>

          {/* Active Filter Pills */}
          {activeFilterTags.length > 0 && (
            <div className="active-tags-row">
              <span className="at-label">Active filters:</span>
              {activeFilterTags.map((tag, i) => (
                <span key={i} className="active-tag-pill">
                  {tag.label}
                  <button onClick={tag.clear} title="Remove filter">
                    <Icon name="x" size={11} />
                  </button>
                </span>
              ))}
              <button className="at-clear-all" onClick={resetFilters}>Clear All</button>
            </div>
          )}

          {/* Cars Display Grid / List */}
          {filtered.length === 0 ? (
            <div className="browse-empty">
              <div className="be-icon">🔍</div>
              <h3>No matching cars found</h3>
              <p>Try broadening your filters or resetting search keywords to see more vehicles.</p>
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
        </main>
      </div>
    </div>
  );
}
