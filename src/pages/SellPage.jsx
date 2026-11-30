import { useState } from "react";
import { useApp } from "../context/AppContext";
import Icon from "../components/Icon";
import { formatPrice } from "../data/cars";
import "./SellPage.css";

const STEPS = ["Vehicle & RTO", "Specifications", "Pricing & Photo", "Review & Publish"];

const PRESET_CAR_PHOTOS = [
  { label: "Hyundai Creta Turbo (SUV)", url: "/images/cars/creta.jpg" },
  { label: "Toyota Camry Hybrid (Sedan)", url: "/images/cars/camry.jpg" },
  { label: "Honda City ZX (Sedan)", url: "/images/cars/city.jpg" },
  { label: "Maruti Swift ZXi (Hatchback)", url: "/images/cars/swift.jpg" },
  { label: "Mahindra Thar 4x4 (Off-Road)", url: "/images/cars/thar.jpg" },
  { label: "Kia Seltos GTX+ (SUV)", url: "/images/cars/seltos.jpg" },
  { label: "Tata Nexon EV (Electric)", url: "/images/cars/nexon.jpg" },
  { label: "BMW 3 Series M Sport (Sedan)", url: "/images/cars/bmw3.jpg" },
  { label: "Volkswagen Polo GT TSI (Hatch)", url: "/images/cars/polo.jpg" },
  { label: "Skoda Octavia L&K (Sedan)", url: "/images/cars/octavia.jpg" }
];

const SAMPLE_RTO_DATABASE = {
  "GJ-01-BK-2024": {
    make: "Maruti",
    model: "Swift ZXi Plus",
    year: "2023",
    type: "Hatchback",
    color: "Metallic Blue",
    fuel: "Petrol",
    transmission: "Manual",
    engine: "1.2L DualJet K-Series",
    km: "18000",
    owners: "1",
    rto: "GJ-01 (Ahmedabad Central)",
    location: "Ahmedabad",
    priceLakhs: "7.2",
    image: "/images/cars/swift.jpg"
  },
  "GJ-05-CR-8899": {
    make: "Hyundai",
    model: "Creta SX(O) Turbo",
    year: "2023",
    type: "SUV",
    color: "Typhoon Silver",
    fuel: "Petrol",
    transmission: "Automatic",
    engine: "1.5L Turbo GDi",
    km: "12000",
    owners: "1",
    rto: "GJ-05 (Surat)",
    location: "Surat",
    priceLakhs: "17.8",
    image: "/images/cars/creta.jpg"
  },
  "GJ-06-TH-4444": {
    make: "Mahindra",
    model: "Thar LX 4x4 Hard Top",
    year: "2022",
    type: "SUV",
    color: "Red Rage",
    fuel: "Diesel",
    transmission: "Manual",
    engine: "2.2L mHawk 130",
    km: "21000",
    owners: "1",
    rto: "GJ-06 (Vadodara)",
    location: "Vadodara",
    priceLakhs: "14.8",
    image: "/images/cars/thar.jpg"
  }
};

export default function SellPage() {
  const { navigate, user, addListing, showToast, goBack } = useApp();
  const [step, setStep] = useState(0);
  const [publishedCar, setPublishedCar] = useState(null);
  const [regInput, setRegInput] = useState("");
  const [rtoSearching, setRtoSearching] = useState(false);
  const [rtoFound, setRtoFound] = useState(false);

  const [form, setForm] = useState({
    make: "Hyundai",
    model: "Creta SX(O) Turbo",
    year: "2023",
    type: "SUV",
    color: "Typhoon Silver",
    fuel: "Petrol",
    transmission: "Automatic",
    engine: "1.5L Turbo GDi",
    km: "18000",
    owners: "1",
    rto: "GJ-01 (Ahmedabad)",
    priceLakhs: "17.5",
    negotiable: true,
    image: "/images/cars/creta.jpg",
    description: "Doctor owned, immaculate condition with complete authorized dealer service records. Zero accident history, ceramic coated paint, and active company warranty.",
    sellerName: user?.name || "Direct Owner",
    sellerPhone: user?.phone || "+91 98765 12345",
    location: "Ahmedabad"
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleRtoLookup = (plateNum) => {
    const clean = (plateNum || regInput).toUpperCase().trim();
    if (!clean) return;
    setRtoSearching(true);
    setRtoFound(false);

    setTimeout(() => {
      setRtoSearching(false);
      const match = SAMPLE_RTO_DATABASE[clean];
      if (match) {
        setForm(prev => ({
          ...prev,
          ...match
        }));
        setRtoFound(true);
        showToast(`✓ VAHAN RTO record found for ${clean}! Details auto-filled.`, "success");
      } else {
        // Fallback realistic RTO parsing
        const rtoCode = clean.split("-").slice(0, 2).join("-");
        setForm(prev => ({
          ...prev,
          rto: `${rtoCode} (Gujarat Passing)`
        }));
        showToast(`RTO series recognized for ${clean}. You can continue below.`, "default");
      }
    }, 600);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalPrice = Math.round(Number(form.priceLakhs) * 100000);
    const newCar = {
      make: form.make,
      model: form.model,
      year: Number(form.year),
      type: form.type,
      price: finalPrice,
      km: Number(form.km) || 20000,
      fuel: form.fuel,
      transmission: form.transmission,
      color: form.color,
      engine: form.engine || "1.5L Petrol",
      owners: Number(form.owners) || 1,
      rto: form.rto,
      image: form.image || "/images/cars/creta.jpg",
      gallery: [form.image || "/images/cars/creta.jpg"],
      description: form.description,
      location: form.location,
      seller: form.sellerName,
      phone: form.sellerPhone
    };

    const created = addListing(newCar);
    setPublishedCar(created);
  };

  if (publishedCar) {
    return (
      <div className="sell-success page-enter">
        <div className="ss-card">
          <div className="ss-icon-wrap">
            <Icon name="check" size={32} />
          </div>
          <h2>Vehicle Listing Published Live!</h2>
          <p>
            Your <strong>{publishedCar.year} {publishedCar.make} {publishedCar.model}</strong> is now live on CarExchange Gujarat and searchable by verified buyers.
          </p>

          <div className="ss-summary-card">
            <img src={publishedCar.image} alt={publishedCar.model} />
            <div>
              <div className="ss-sc-title">{publishedCar.year} {publishedCar.make} {publishedCar.model}</div>
              <div className="ss-sc-price">{formatPrice(publishedCar.price)}</div>
              <div className="ss-sc-loc"><Icon name="mapPin" size={12} /> {publishedCar.location} • Gujarat</div>
            </div>
          </div>

          <div className="ss-actions">
            <button className="ss-btn-primary" onClick={() => navigate("detail", publishedCar)}>
              View Your Live Listing →
            </button>
            <button className="ss-btn-outline" onClick={() => navigate("browse")}>
              Browse All Inventory
            </button>
            <button
              className="ss-btn-ghost"
              onClick={() => {
                setPublishedCar(null);
                setStep(0);
              }}
            >
              List Another Vehicle
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sell-page page-enter">
      <div className="sell-inner">
        <div className="page-top-back-row">
          <button className="top-back-pill" onClick={goBack} title="Go back">
            <Icon name="arrowLeft" size={13} /> Back to Marketplace
          </button>
        </div>

        <div className="sell-header">
          <span className="sell-tag">Direct Seller Hub</span>
          <h1>Sell Your Car in Gujarat</h1>
          <p>Instant online valuation, zero broker fee, and free doorstep physical inspection.</p>
        </div>

        {/* PROGRESS STEPPER */}
        <div className="sell-stepper">
          {STEPS.map((s, i) => (
            <div key={s} className={`step-item ${i === step ? "active" : i < step ? "done" : ""}`}>
              <div className="step-circle" onClick={() => i < step && setStep(i)}>
                {i < step ? <Icon name="check" size={14} /> : i + 1}
              </div>
              <span className="step-name">{s}</span>
              {i < STEPS.length - 1 && <div className="step-line" />}
            </div>
          ))}
        </div>

        <div className="sell-content-grid">
          {/* FORM CONTAINER */}
          <div className="sell-form-card">
            {/* STEP 0: Vehicle Info */}
            {step === 0 && (
              <div className="step-pane fade-in">
                {/* Instant RTO Plate Lookup Widget */}
                <div className="rto-lookup-box">
                  <div className="rlb-head">
                    <span className="rlb-badge">⚡ Instant Auto-Fill</span>
                    <h4>Enter Vehicle Registration Number</h4>
                    <p>Lookup government VAHAN database to instantly fetch model, year, and RTO specs.</p>
                  </div>
                  <div className="rlb-input-row">
                    <div className="rto-plate-input">
                      <span className="rpi-ind">IND</span>
                      <input
                        type="text"
                        placeholder="GJ-01-BK-2024"
                        value={regInput}
                        onChange={e => setRegInput(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && handleRtoLookup()}
                      />
                    </div>
                    <button
                      type="button"
                      className="rto-lookup-btn"
                      onClick={() => handleRtoLookup()}
                      disabled={rtoSearching}
                    >
                      {rtoSearching ? "Verifying..." : "Fetch Car Specs →"}
                    </button>
                  </div>

                  {/* Sample Chips */}
                  <div className="rto-samples">
                    <span>Try Sample Plates:</span>
                    {Object.keys(SAMPLE_RTO_DATABASE).map(plate => (
                      <button
                        key={plate}
                        type="button"
                        className="rto-sample-chip"
                        onClick={() => {
                          setRegInput(plate);
                          handleRtoLookup(plate);
                        }}
                      >
                        {plate} ({SAMPLE_RTO_DATABASE[plate].model})
                      </button>
                    ))}
                  </div>

                  {rtoFound && (
                    <div className="rto-success-alert fade-in">
                      <Icon name="check" size={16} />
                      <span>Verified VAHAN record retrieved! Form fields populated below.</span>
                    </div>
                  )}
                </div>

                <h3 style={{ marginTop: 24, marginBottom: 16 }}>Vehicle Basics</h3>
                <div className="form-grid">
                  <div className="form-field">
                    <label>Brand / Manufacturer *</label>
                    <select value={form.make} onChange={e => set("make", e.target.value)}>
                      {["Hyundai", "Maruti", "Honda", "Toyota", "Tata", "Kia", "MG", "BMW", "Mercedes", "Volkswagen", "Skoda", "Mahindra", "Jeep", "Nissan", "Ford"].map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Model & Variant *</label>
                    <input
                      type="text"
                      placeholder="e.g. City ZX, Creta SX(O), Swift ZXi"
                      required
                      value={form.model}
                      onChange={e => set("model", e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label>Year of Manufacture *</label>
                    <select value={form.year} onChange={e => set("year", e.target.value)}>
                      {Array.from({ length: 15 }, (_, i) => 2025 - i).map(y => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Body Style *</label>
                    <select value={form.type} onChange={e => set("type", e.target.value)}>
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Hatchback">Hatchback</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Exterior Color *</label>
                    <input
                      type="text"
                      placeholder="e.g. Pearl White, Lunar Silver"
                      value={form.color}
                      onChange={e => set("color", e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label>Registered City (Gujarat) *</label>
                    <select value={form.location} onChange={e => set("location", e.target.value)}>
                      {["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Anand", "Bharuch"].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="step-actions">
                  <button className="btn-next" onClick={() => setStep(1)}>
                    Proceed to Specifications →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 1: Specifications */}
            {step === 1 && (
              <div className="step-pane fade-in">
                <h3>Step 2: Technical Specifications</h3>
                <div className="form-grid">
                  <div className="form-field">
                    <label>Fuel Type *</label>
                    <select value={form.fuel} onChange={e => set("fuel", e.target.value)}>
                      <option value="Petrol">Petrol</option>
                      <option value="Diesel">Diesel</option>
                      <option value="Electric">Electric (EV)</option>
                      <option value="CNG">CNG / Hybrid</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Transmission *</label>
                    <select value={form.transmission} onChange={e => set("transmission", e.target.value)}>
                      <option value="Automatic">Automatic (AT / DCT / CVT)</option>
                      <option value="Manual">Manual (MT)</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Kilometers Driven *</label>
                    <input
                      type="number"
                      placeholder="e.g. 24000"
                      value={form.km}
                      onChange={e => set("km", e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label>Number of Owners *</label>
                    <select value={form.owners} onChange={e => set("owners", e.target.value)}>
                      <option value="1">1st Owner (Single Hand)</option>
                      <option value="2">2nd Owner</option>
                      <option value="3">3rd or more</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Engine Specification</label>
                    <input
                      type="text"
                      placeholder="e.g. 1.5L Turbo GDi, 1.2L K-Series"
                      value={form.engine}
                      onChange={e => set("engine", e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label>RTO Passing *</label>
                    <input
                      type="text"
                      placeholder="e.g. GJ-01 (Ahmedabad)"
                      value={form.rto}
                      onChange={e => set("rto", e.target.value)}
                    />
                  </div>
                </div>

                <div className="step-actions">
                  <button className="btn-back" onClick={() => setStep(0)}>
                    ← Back
                  </button>
                  <button className="btn-next" onClick={() => setStep(2)}>
                    Proceed to Pricing & Photo →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Pricing & Photo */}
            {step === 2 && (
              <div className="step-pane fade-in">
                <h3>Step 3: Asking Price & Vehicle Photo</h3>

                <div className="form-grid">
                  <div className="form-field">
                    <label>Expected Price (₹ in Lakhs) *</label>
                    <input
                      type="number"
                      step="0.05"
                      placeholder="e.g. 14.50 (for 14.5 Lakh)"
                      required
                      value={form.priceLakhs}
                      onChange={e => set("priceLakhs", e.target.value)}
                    />
                    <small className="field-hint">
                      Equivalent to: ₹{Math.round(Number(form.priceLakhs || 0) * 100000).toLocaleString("en-IN")}
                    </small>
                  </div>

                  <div className="form-field">
                    <label>Custom Photo URL or Direct Image</label>
                    <input
                      type="text"
                      placeholder="Paste image link or choose preset below"
                      value={form.image}
                      onChange={e => set("image", e.target.value)}
                    />
                  </div>
                </div>

                <div className="preset-photos-section">
                  <label className="pps-label">Or choose an authentic photograph matching your car:</label>
                  <div className="preset-photos-grid">
                    {PRESET_CAR_PHOTOS.map((p, i) => (
                      <div
                        key={i}
                        className={`pps-item ${form.image === p.url ? "selected" : ""}`}
                        onClick={() => set("image", p.url)}
                      >
                        <img src={p.url} alt={p.label} />
                        <span>{p.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-field" style={{ marginTop: 16 }}>
                  <label>Vehicle Description & Service Highlights</label>
                  <textarea
                    rows={3}
                    placeholder="Describe maintenance history, tyre condition, reason for selling..."
                    value={form.description}
                    onChange={e => set("description", e.target.value)}
                  />
                </div>

                <div className="step-actions">
                  <button className="btn-back" onClick={() => setStep(1)}>
                    ← Back
                  </button>
                  <button className="btn-next" onClick={() => setStep(3)}>
                    Review & Publish →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Review & Publish */}
            {step === 3 && (
              <div className="step-pane fade-in">
                <h3>Step 4: Seller Info & Final Confirmation</h3>

                <div className="form-grid">
                  <div className="form-field">
                    <label>Seller / Owner Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Arjun Patel"
                      required
                      value={form.sellerName}
                      onChange={e => set("sellerName", e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label>Contact Phone (WhatsApp Inquiries) *</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      required
                      value={form.sellerPhone}
                      onChange={e => set("sellerPhone", e.target.value)}
                    />
                  </div>
                </div>

                <div className="review-summary-box">
                  <div className="rsb-title">Listing Preview Summary</div>
                  <div className="rsb-rows">
                    <div className="rsb-row">
                      <span>Vehicle:</span>
                      <strong>{form.year} {form.make} {form.model}</strong>
                    </div>
                    <div className="rsb-row">
                      <span>Price:</span>
                      <strong>₹{Math.round(Number(form.priceLakhs) * 100000).toLocaleString("en-IN")} ({form.priceLakhs} Lakh)</strong>
                    </div>
                    <div className="rsb-row">
                      <span>Kilometers:</span>
                      <strong>{Number(form.km || 0).toLocaleString("en-IN")} km</strong>
                    </div>
                    <div className="rsb-row">
                      <span>Fuel & Gearbox:</span>
                      <strong>{form.fuel} • {form.transmission}</strong>
                    </div>
                    <div className="rsb-row">
                      <span>Location:</span>
                      <strong>{form.location}, Gujarat</strong>
                    </div>
                  </div>
                </div>

                <div className="step-actions">
                  <button className="btn-back" onClick={() => setStep(2)}>
                    ← Back
                  </button>
                  <button className="btn-publish" onClick={handleSubmit}>
                    🚀 Publish Live to Marketplace
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* LIVE CARD PREVIEW (RIGHT COLUMN) */}
          <div className="sell-preview-sidebar">
            <div className="sps-title">
              <Icon name="eye" size={15} /> Real-Time Card Preview
            </div>
            <div className="preview-card-wrap">
              <div className="car-card">
                <div className="cc-img-wrap">
                  <img
                    src={form.image || "/images/cars/creta.jpg"}
                    alt="Preview"
                    className="cc-img"
                    onError={(e) => {
                      e.currentTarget.src = "/images/cars/creta.jpg";
                    }}
                  />
                  <div className="cc-badges-layer">
                    <span className="cc-badge b-new">New Listing</span>
                    <span className="cc-verified-badge">
                      <Icon name="check" size={11} /> Verified
                    </span>
                  </div>
                </div>
                <div className="cc-body">
                  <div className="cc-meta">
                    <span className="cc-make">{form.make || "Make"}</span>
                    <span className="cc-year">{form.year || "2023"}</span>
                  </div>
                  <h3 className="cc-name">{form.model || "Car Model"}</h3>
                  <div className="cc-specs">
                    <span className="cc-spec">
                      <Icon name="speedometer" size={13} />
                      {form.km ? `${(Number(form.km)/1000).toFixed(0)}k km` : "20k km"}
                    </span>
                    <span className="cc-spec">
                      <Icon name="fuel" size={13} />
                      {form.fuel}
                    </span>
                    <span className="cc-spec">
                      <Icon name="gear" size={13} />
                      {form.transmission}
                    </span>
                  </div>
                  <div className="cc-footer">
                    <div className="cc-pricing">
                      <div className="cc-price">
                        {form.priceLakhs ? `₹${form.priceLakhs} Lakh` : "₹14.50 Lakh"}
                      </div>
                      <div className="cc-emi">EMI available</div>
                    </div>
                    <div className="cc-loc">
                      <Icon name="mapPin" size={12} /> {form.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="sps-perks">
              <div className="sps-perk">
                <Icon name="check" size={14} color="#10B981" /> Free unlimited listing
              </div>
              <div className="sps-perk">
                <Icon name="check" size={14} color="#10B981" /> Direct buyer inquiries to your phone
              </div>
              <div className="sps-perk">
                <Icon name="check" size={14} color="#10B981" /> Gujarat RTO transfer assistance
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
