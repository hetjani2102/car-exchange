import { useState } from "react";
import { useApp } from "../context/AppContext";
import Icon from "../components/Icon";
import { formatPrice } from "../data/cars";
import "./SellPage.css";

const STEPS = ["Vehicle Info", "Specifications", "Pricing & Photo", "Review & Publish"];

const PRESET_CAR_PHOTOS = [
  { label: "Modern Sedan (White)", url: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80" },
  { label: "Executive Sedan (Silver)", url: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80" },
  { label: "Compact SUV (Silver)", url: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80" },
  { label: "Midsize SUV (Grey)", url: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80" },
  { label: "Sporty Hatchback (Blue)", url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80" },
  { label: "Luxury Sedan (White)", url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80" },
  { label: "Rugged Offroad 4x4", url: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&w=1200&q=80" },
  { label: "Hot Hatchback (Red)", url: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80" }
];

export default function SellPage() {
  const { navigate, user, addListing, showToast } = useApp();
  const [step, setStep] = useState(0);
  const [publishedCar, setPublishedCar] = useState(null);

  const [form, setForm] = useState({
    make: "Hyundai",
    model: "Verna SX(O) Turbo",
    year: "2022",
    type: "Sedan",
    color: "Polar White",
    fuel: "Petrol",
    transmission: "Automatic",
    engine: "1.5L Turbo GDi",
    km: "24000",
    owners: "1",
    rto: "GJ-01 (Ahmedabad)",
    priceLakhs: "14.5",
    negotiable: true,
    image: PRESET_CAR_PHOTOS[0].url,
    description: "Single-handed driven car, completely company maintained with genuine service history. No accident record, clean interior, all new Michelin tyres.",
    sellerName: user?.name || "Direct Owner",
    sellerPhone: user?.phone || "+91 98765 12345",
    location: "Ahmedabad"
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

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
      image: form.image || PRESET_CAR_PHOTOS[0].url,
      gallery: [form.image || PRESET_CAR_PHOTOS[0].url],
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
        <div className="sell-header">
          <span className="sell-tag">Direct Seller Portal</span>
          <h1>Sell Your Car in Gujarat</h1>
          <p>Zero brokerage, instant buyer inquiries, and paperless RC transfer.</p>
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
                <h3>Step 1: Basic Vehicle Details</h3>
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
                  <label className="pps-label">Or choose a professional automotive photograph matching your car:</label>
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
                    src={form.image || PRESET_CAR_PHOTOS[0].url}
                    alt="Preview"
                    className="cc-img"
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
                <Icon name="check" size={14} color="#10B981" /> Direct buyer calls to your phone
              </div>
              <div className="sps-perk">
                <Icon name="check" size={14} color="#10B981" /> Gujarat RTO transfer support
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
