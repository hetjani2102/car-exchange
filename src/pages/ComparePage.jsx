import { useApp } from "../context/AppContext";
import { formatPrice, formatEMI } from "../data/cars";
import { CarCard } from "../components/CarCard";
import Icon from "../components/Icon";
import "./ComparePage.css";

const SPEC_KEYS = [
  { label: "Price", key: "price", format: v => formatPrice(v), highlight: "min" },
  { label: "Estimated EMI", key: "price", format: v => formatEMI(v) },
  { label: "Manufacturing Year", key: "year", highlight: "max" },
  { label: "Kilometers Driven", key: "km", format: v => `${v.toLocaleString("en-IN")} km`, highlight: "min" },
  { label: "Fuel Type", key: "fuel" },
  { label: "Transmission", key: "transmission" },
  { label: "Engine Specs", key: "engine" },
  { label: "Fuel Economy / Range", key: "mileage", format: v => v || "Standard" },
  { label: "Seating Capacity", key: "seats", format: v => `${v} Seats` },
  { label: "Exterior Color", key: "color" },
  { label: "Body Style", key: "type" },
  { label: "Ownership History", key: "owners", format: v => v === 1 ? "1st Owner" : `${v} Owners`, highlight: "min" },
  { label: "Inspection Score", key: "inspectionScore", format: v => `${v || 95}/100 Score`, highlight: "max" },
  { label: "Registration RTO", key: "rto", format: v => v || "Gujarat" },
  { label: "Location", key: "location" }
];

export default function ComparePage() {
  const { compareCars, setCompareCars, navigate, goBack, cars } = useApp();
  const suggestions = cars.filter(c => !compareCars.some(x => x.id === c.id)).slice(0, 4);

  const removeFromCompare = (id) => setCompareCars(prev => prev.filter(c => c.id !== id));

  const isBestValue = (key, car) => {
    if (compareCars.length < 2) return false;
    const rule = SPEC_KEYS.find(s => s.key === key)?.highlight;
    if (!rule) return false;
    const values = compareCars.map(c => Number(c[key])).filter(v => !isNaN(v));
    if (rule === "min") return car[key] === Math.min(...values);
    if (rule === "max") return car[key] === Math.max(...values);
    return false;
  };

  return (
    <div className="compare-page page-enter">
      <div className="compare-inner">
        <div className="page-top-back-row">
          <button className="top-back-pill" onClick={goBack} title="Go back">
            <Icon name="arrowLeft" size={13} /> Back to Marketplace
          </button>
        </div>

        <div className="compare-header">
          <div>
            <h1>Side-by-Side Car Comparison</h1>
            <p>Compare detailed engineering specs, fuel economy, ownership, and prices to make the right choice.</p>
          </div>
          {compareCars.length > 0 && (
            <button className="compare-clear-btn" onClick={() => setCompareCars([])}>
              Clear Comparison ({compareCars.length}/3)
            </button>
          )}
        </div>

        {compareCars.length === 0 ? (
          <div className="compare-empty-state">
            <div className="ces-icon"><Icon name="compare" size={38} color="#2563eb" /></div>
            <h2>No Cars Selected for Comparison</h2>
            <p>You can compare up to 3 cars at once. Browse the inventory and click "Compare Specs" on any car.</p>
            <button className="ces-browse-btn" onClick={() => navigate("browse")}>
              <Icon name="search" size={16} /> Browse Certified Inventory
            </button>

            <div className="ces-suggestions-section">
              <h3>Quick Compare Suggestions</h3>
              <div className="ces-grid">
                {suggestions.map(car => (
                  <CarCard key={car.id} car={car} compact />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="compare-table-container">
            <div className="compare-matrix">
              {/* Labels Column */}
              <div className="matrix-col matrix-labels-col">
                <div className="matrix-header-cell">
                  <span className="mhc-label">Specifications</span>
                </div>
                {SPEC_KEYS.map(s => (
                  <div key={s.label} className="matrix-row-label">
                    {s.label}
                  </div>
                ))}
                <div className="matrix-row-label">Action</div>
              </div>

              {/* Compared Cars Columns */}
              {compareCars.map(car => (
                <div key={car.id} className="matrix-col matrix-car-col">
                  <div className="matrix-car-header">
                    <button
                      className="matrix-remove-btn"
                      onClick={() => removeFromCompare(car.id)}
                      title="Remove from comparison"
                    >
                      <Icon name="x" size={14} />
                    </button>
                    <div className="matrix-img-wrap">
                      <img src={car.image} alt={car.model} />
                      {car.badge && <span className="matrix-badge">{car.badge}</span>}
                    </div>
                    <div className="matrix-car-make">{car.make}</div>
                    <h3 className="matrix-car-name">{car.year} {car.model}</h3>
                    <div className="matrix-car-price">{formatPrice(car.price)}</div>
                    <button className="matrix-detail-btn" onClick={() => navigate("detail", car)}>
                      View Full Details →
                    </button>
                  </div>

                  {SPEC_KEYS.map(s => {
                    const val = s.format ? s.format(car[s.key]) : car[s.key];
                    const isBest = isBestValue(s.key, car);
                    return (
                      <div key={s.label} className={`matrix-row-val ${isBest ? "highlight-best" : ""}`}>
                        {val || "—"}
                        {isBest && <span className="best-tag">Best Value</span>}
                      </div>
                    );
                  })}

                  <div className="matrix-row-val action-cell">
                    <button className="matrix-book-btn" onClick={() => navigate("detail", car)}>
                      Book Test Drive
                    </button>
                  </div>
                </div>
              ))}

              {/* Add More Slot */}
              {compareCars.length < 3 && (
                <div className="matrix-col matrix-add-col">
                  <div className="matrix-add-placeholder" onClick={() => navigate("browse")}>
                    <div className="map-icon">+</div>
                    <strong>Add Another Car</strong>
                    <span>({3 - compareCars.length} slot available)</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
