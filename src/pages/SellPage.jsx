import { useState } from "react";
import { useApp } from "../context/AppContext";
import { isValidIndianPhone, isValidName, isValidRtoPlate, isValidImageSource } from "../utils/validation";
import Icon from "../components/Icon";
import { formatPrice } from "../data/cars";
import "./SellPage.css";

const STEPS = ["Vehicle & RTO", "Specifications", "Pricing & Photo", "Review & Publish"];

const PRESET_CAR_PHOTOS = [
  { label: "Hyundai Creta Turbo (SUV)", url: "/images/cars/creta.jpg" },
  { label: "Toyota Camry Hybrid (Sedan)", url: "/images/cars/camry.jpg" },
  { label: "Honda City ZX (Sedan)", url: "/images/cars/city.jpg" },
  { label: "Maruti Swift ZXi (Hatchback)", url: "/images/cars/swift.jpg" },
  { label: "Kia Seltos GTX+ (SUV)", url: "/images/cars/seltos.jpg" },
  { label: "Tata Nexon EV (Electric)", url: "/images/cars/nexon.jpg" },
  { label: "BMW 3 Series M Sport (Sedan)", url: "/images/cars/bmw3.jpg" },
  { label: "Mercedes C-Class (Sedan)", url: "/images/cars/mercedes_c.jpg" },
  { label: "Jeep Compass 4x4 (SUV)", url: "/images/cars/compass.jpg" },
  { label: "Nissan Magnite Turbo (SUV)", url: "/images/cars/magnite.jpg" }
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
  const { navigate, user, isDemo, exitDemoToAuth, addListing, showToast, goBack } = useApp();
  const [step, setStep] = useState(0);
  const [publishedCar, setPublishedCar] = useState(null);
  const [regInput, setRegInput] = useState("");
  const [rtoError, setRtoError] = useState("");
  const [rtoSearching, setRtoSearching] = useState(false);
  const [rtoFound, setRtoFound] = useState(false);
  const [errors, setErrors] = useState({});
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedPhotos, setUploadedPhotos] = useState([]);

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

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: "" }));
  };

  if (isDemo) {
    return (
      <div className="sell-page page-enter" style={{ padding: "56px 24px", minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ maxWidth: 520, width: "100%", background: "#ffffff", border: "1px solid #e6e8ec", borderRadius: 20, padding: "36px 28px", textAlign: "center", boxShadow: "0 12px 32px rgba(15, 23, 42, 0.06)" }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "#eff6ff", color: "#2563eb", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
            <Icon name="lock" size={26} />
          </div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 800, color: "#11141a", margin: "0 0 8px" }}>
            Verified Account Required to Sell Cars
          </h2>
          <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.6, margin: "0 0 22px" }}>
            You are currently in <strong>View-Only Demo Mode</strong>. You can browse cars, inspect reports, and compare vehicles, while listing cars requires a registered seller account.
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => exitDemoToAuth("register")}
              style={{ background: "#2563eb", color: "#fff", border: "none", borderRadius: 10, padding: "11px 18px", fontSize: 13.5, fontWeight: 700, cursor: "pointer" }}
            >
              Create Free Account →
            </button>
            <button
              type="button"
              onClick={() => exitDemoToAuth("signin")}
              style={{ background: "#f8fafc", color: "#0f172a", border: "1px solid #cbd5e1", borderRadius: 10, padding: "11px 18px", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate("browse")}
              style={{ background: "transparent", color: "#64748b", border: "1px solid #e2e8f0", borderRadius: 10, padding: "11px 16px", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}
            >
              Back to Browse
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Compress uploaded photo via canvas so it stores cleanly in localStorage
  const compressImageFile = (file) => {
    return new Promise((resolve, reject) => {
      if (!file.type.startsWith("image/")) {
        reject(new Error("Only JPG, PNG, or WebP image files are supported"));
        return;
      }
      const reader = new FileReader();
      reader.onload = (evt) => {
        const img = new Image();
        img.onload = () => {
          const maxWidth = 1000;
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.onerror = () => reject(new Error("Could not read image file"));
        img.src = evt.target.result;
      };
      reader.onerror = () => reject(new Error("Failed to load file"));
      reader.readAsDataURL(file);
    });
  };

  const handlePhotoFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    if (uploadedPhotos.length + files.length > 6) {
      setErrors(e => ({ ...e, image: "Maximum 6 photos allowed per listing" }));
      return;
    }

    const validUrls = [];
    for (const file of files) {
      try {
        const compressed = await compressImageFile(file);
        validUrls.push(compressed);
      } catch (err) {
        setErrors(e => ({ ...e, image: err.message }));
        return;
      }
    }

    const nextGallery = [...uploadedPhotos, ...validUrls];
    setUploadedPhotos(nextGallery);
    set("image", nextGallery[0]);
    showToast(`${validUrls.length} photo${validUrls.length > 1 ? "s" : ""} uploaded and optimized!`, "success");
  };

  const removeUploadedPhoto = (idx) => {
    const next = uploadedPhotos.filter((_, i) => i !== idx);
    setUploadedPhotos(next);
    if (next.length > 0) {
      set("image", next[0]);
    } else {
      set("image", PRESET_CAR_PHOTOS[0].url);
    }
  };

  const validateStep = (s) => {
    const e = {};
    if (s === 0) {
      if (!form.model.trim() || form.model.trim().length < 2) e.model = "Enter a valid car model & variant";
      if (!form.color.trim() || form.color.trim().length < 2) e.color = "Enter exterior color";
    } else if (s === 1) {
      const kmNum = Number(form.km);
      if (form.km === "" || isNaN(kmNum) || kmNum < 0 || kmNum > 300000) e.km = "Enter valid kilometers (0 – 3,00,000)";
      if (!form.engine.trim() || form.engine.trim().length < 3) e.engine = "Enter engine specification";
      if (!form.rto.trim() || form.rto.trim().length < 4) e.rto = "Enter valid RTO passing code (e.g. GJ-01)";
    } else if (s === 2) {
      const priceNum = Number(form.priceLakhs);
      if (!form.priceLakhs || isNaN(priceNum) || priceNum < 0.5 || priceNum > 500) e.priceLakhs = "Enter a valid price between ₹0.5 and ₹500 Lakh";
      if (!isValidImageSource(form.image)) e.image = "Provide a valid photo URL or select a preset below";
      if (!form.description.trim() || form.description.trim().length < 20) e.description = "Add at least 20 characters describing vehicle condition";
    } else if (s === 3) {
      if (!isValidName(form.sellerName)) e.sellerName = "Enter a valid seller name (min 2 letters)";
      if (!isValidIndianPhone(form.sellerPhone)) e.sellerPhone = "Enter a valid 10-digit Indian mobile number";
    }
    return e;
  };

  const goNextStep = (nextIdx) => {
    const errs = validateStep(step);
    if (Object.keys(errs).length) {
      setErrors(errs);
      showToast("Please fix the highlighted fields to continue", "warn");
      return;
    }
    setStep(nextIdx);
  };

  const handleRtoLookup = (plateNum) => {
    const clean = (plateNum || regInput).toUpperCase().trim();
    if (!clean) {
      setRtoError("Enter a registration number (e.g. GJ-01-BK-2024)");
      return;
    }
    if (!isValidRtoPlate(clean)) {
      setRtoError("Invalid RTO format. Example: GJ-01-BK-2024");
      return;
    }
    setRtoError("");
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
        setErrors({});
        setRtoFound(true);
        showToast(`VAHAN RTO record found for ${clean}! Details auto-filled.`, "success");
      } else {
        const parts = clean.replace(/\s+/g, "-").split("-");
        const rtoCode = parts.length >= 2 ? `${parts[0]}-${parts[1]}` : clean.slice(0, 4);
        setForm(prev => ({
          ...prev,
          rto: `${rtoCode} (Gujarat Passing)`
        }));
        showToast(`RTO series recognized for ${clean}. You can continue below.`, "default");
      }
    }, 550);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateStep(3);
    if (Object.keys(errs).length) {
      setErrors(errs);
      showToast("Please enter valid seller details before publishing", "warn");
      return;
    }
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
      gallery: uploadedPhotos.length > 0 ? uploadedPhotos : [form.image || "/images/cars/creta.jpg"],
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
                    <span className="rlb-badge"><Icon name="zap" size={11} /> Instant Auto-Fill</span>
                    <h4>Enter Vehicle Registration Number</h4>
                    <p>Lookup government VAHAN database to instantly fetch model, year, and RTO specs.</p>
                  </div>
                  <div className="rlb-input-row">
                    <div className={`rto-plate-input ${rtoError ? "has-error" : ""}`}>
                      <span className="rpi-ind">IND</span>
                      <input
                        type="text"
                        placeholder="GJ-01-BK-2024"
                        value={regInput}
                        onChange={e => {
                          setRegInput(e.target.value);
                          setRtoError("");
                        }}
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
                  {rtoError && (
                    <span className="field-error-msg" style={{ marginTop: 8 }}>
                      <Icon name="info" size={12} /> {rtoError}
                    </span>
                  )}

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

                  <div className={`form-field ${errors.model ? "has-error" : ""}`}>
                    <label>Model & Variant *</label>
                    <input
                      type="text"
                      placeholder="e.g. City ZX, Creta SX(O), Swift ZXi"
                      value={form.model}
                      onChange={e => set("model", e.target.value)}
                    />
                    {errors.model && (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {errors.model}</span>
                    )}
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

                  <div className={`form-field ${errors.color ? "has-error" : ""}`}>
                    <label>Exterior Color *</label>
                    <input
                      type="text"
                      placeholder="e.g. Pearl White, Lunar Silver"
                      value={form.color}
                      onChange={e => set("color", e.target.value)}
                    />
                    {errors.color && (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {errors.color}</span>
                    )}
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
                  <button className="btn-next" onClick={() => goNextStep(1)}>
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

                  <div className={`form-field ${errors.km ? "has-error" : ""}`}>
                    <label>Kilometers Driven *</label>
                    <input
                      type="number"
                      placeholder="e.g. 24000"
                      value={form.km}
                      onChange={e => set("km", e.target.value)}
                    />
                    {errors.km && (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {errors.km}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label>Number of Owners *</label>
                    <select value={form.owners} onChange={e => set("owners", e.target.value)}>
                      <option value="1">1st Owner (Single Hand)</option>
                      <option value="2">2nd Owner</option>
                      <option value="3">3rd or more</option>
                    </select>
                  </div>

                  <div className={`form-field ${errors.engine ? "has-error" : ""}`}>
                    <label>Engine Specification *</label>
                    <input
                      type="text"
                      placeholder="e.g. 1.5L Turbo GDi, 1.2L K-Series"
                      value={form.engine}
                      onChange={e => set("engine", e.target.value)}
                    />
                    {errors.engine && (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {errors.engine}</span>
                    )}
                  </div>

                  <div className={`form-field ${errors.rto ? "has-error" : ""}`}>
                    <label>RTO Passing *</label>
                    <input
                      type="text"
                      placeholder="e.g. GJ-01 (Ahmedabad)"
                      value={form.rto}
                      onChange={e => set("rto", e.target.value)}
                    />
                    {errors.rto && (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {errors.rto}</span>
                    )}
                  </div>
                </div>

                <div className="step-actions">
                  <button className="btn-back" onClick={() => setStep(0)}>
                    ← Back
                  </button>
                  <button className="btn-next" onClick={() => goNextStep(2)}>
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
                  <div className={`form-field ${errors.priceLakhs ? "has-error" : ""}`}>
                    <label>Expected Price (₹ in Lakhs) *</label>
                    <input
                      type="number"
                      step="0.05"
                      placeholder="e.g. 14.50 (for 14.5 Lakh)"
                      value={form.priceLakhs}
                      onChange={e => set("priceLakhs", e.target.value)}
                    />
                    {errors.priceLakhs ? (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {errors.priceLakhs}</span>
                    ) : (
                      <small className="field-hint">
                        Equivalent to: ₹{Math.round(Number(form.priceLakhs || 0) * 100000).toLocaleString("en-IN")}
                      </small>
                    )}
                  </div>

                  <div className={`form-field ${errors.image ? "has-error" : ""}`}>
                    <label>Custom Photo URL or Direct Image *</label>
                    <input
                      type="text"
                      placeholder="Paste image link or choose preset below"
                      value={form.image}
                      onChange={e => set("image", e.target.value)}
                    />
                    {errors.image && (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {errors.image}</span>
                    )}
                  </div>
                </div>

                {/* REAL DRAG & DROP MULTI-PHOTO UPLOADER */}
                <div style={{ marginTop: 18 }}>
                  <label className="pps-label">Upload Real Car Photos (Up to 6 Angles)</label>
                  <label
                    className={`photo-dropzone ${isDragging ? "dragging" : ""} ${errors.image ? "has-error" : ""}`}
                    style={{ display: "block" }}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      handlePhotoFiles(e.dataTransfer.files);
                    }}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      style={{ display: "none" }}
                      onChange={(e) => handlePhotoFiles(e.target.files)}
                    />
                    <div className="pdz-icon">
                      <Icon name="upload" size={20} />
                    </div>
                    <div className="pdz-title">Drag & drop vehicle photos here, or click to browse</div>
                    <div className="pdz-sub">JPG, PNG or WebP · Automatically optimized for fast loading</div>
                    <span className="pdz-btn">Choose Photos from Device</span>
                  </label>

                  {uploadedPhotos.length > 0 && (
                    <div className="uploaded-gallery-grid">
                      {uploadedPhotos.map((src, i) => (
                        <div
                          key={i}
                          className={`ug-item ${form.image === src ? "cover" : ""}`}
                          onClick={() => set("image", src)}
                          title="Click to set as Cover Photo"
                        >
                          <img src={src} alt={`Upload ${i + 1}`} />
                          {form.image === src && <span className="ug-cover-badge">Cover</span>}
                          <button
                            type="button"
                            className="ug-remove-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeUploadedPhoto(i);
                            }}
                            title="Remove photo"
                          >
                            <Icon name="x" size={11} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="preset-photos-section">
                  <label className="pps-label">Or choose an authentic studio photograph matching your car:</label>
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

                <div className={`form-field ${errors.description ? "has-error" : ""}`} style={{ marginTop: 16 }}>
                  <label>Vehicle Description & Service Highlights *</label>
                  <textarea
                    rows={3}
                    placeholder="Describe maintenance history, tyre condition, reason for selling..."
                    value={form.description}
                    onChange={e => set("description", e.target.value)}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    {errors.description ? (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {errors.description}</span>
                    ) : (
                      <span className="field-valid-hint">Minimum 20 characters</span>
                    )}
                    <span className={`field-char-count ${form.description.trim().length >= 20 ? "ok" : ""}`}>
                      {form.description.trim().length}/20+
                    </span>
                  </div>
                </div>

                <div className="step-actions">
                  <button className="btn-back" onClick={() => setStep(1)}>
                    ← Back
                  </button>
                  <button className="btn-next" onClick={() => goNextStep(3)}>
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
                  <div className={`form-field ${errors.sellerName ? "has-error" : ""}`}>
                    <label>Seller / Owner Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Arjun Patel"
                      value={form.sellerName}
                      onChange={e => set("sellerName", e.target.value)}
                    />
                    {errors.sellerName && (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {errors.sellerName}</span>
                    )}
                  </div>

                  <div className={`form-field ${errors.sellerPhone ? "has-error" : ""}`}>
                    <label>Contact Phone (WhatsApp Inquiries) *</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.sellerPhone}
                      onChange={e => set("sellerPhone", e.target.value)}
                    />
                    {errors.sellerPhone && (
                      <span className="field-error-msg"><Icon name="info" size={12} /> {errors.sellerPhone}</span>
                    )}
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
                    Publish Live to Marketplace →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* LIVE CARD PREVIEW (RIGHT COLUMN - AUTO.HUNT CARD) */}
          <div className="sell-preview-sidebar">
            <div className="sps-title">
              <Icon name="eye" size={15} /> Real-Time Listing Preview
            </div>
            <div className="preview-card-wrap">
              <div className="pro-car-card autohunt-card">
                <div className="ahc-header">
                  <div className="ahc-title-col">
                    <h3 className="ahc-title">{form.make || "Make"} {form.model || "Car Model"}</h3>
                    <div className="ahc-subtitle">{form.year || "2023"} • {form.type} • {form.transmission}</div>
                  </div>
                  <span className="ahc-bookmark-btn">
                    <Icon name="heart" size={16} />
                  </span>
                </div>

                <div className="ahc-img-frame">
                  <img
                    src={form.image || "/images/cars/creta.jpg"}
                    alt="Preview"
                    className="ahc-img"
                    onError={(e) => {
                      e.currentTarget.src = "/images/cars/creta.jpg";
                    }}
                  />
                  <span className="ahc-inspect-pill">
                    <Icon name="shield" size={11} /> 94/100
                  </span>
                </div>

                <div className="ahc-meta-strip">
                  <span>{Number(form.km || 20000).toLocaleString("en-IN")} km</span>
                  <span className="ahc-dot">•</span>
                  <span>{form.fuel}</span>
                  <span className="ahc-dot">•</span>
                  <span>{form.owners === "1" ? "1st Owner" : `${form.owners} Owners`}</span>
                  <span className="ahc-dot">•</span>
                  <span>{form.location}</span>
                </div>

                <div className="ahc-footer">
                  <div className="ahc-badges-col">
                    <span className="ahc-status-pill blue">Verified Listing</span>
                  </div>
                  <div className="ahc-price-col">
                    <div className="ahc-price">
                      {form.priceLakhs ? `₹${form.priceLakhs} Lakh` : "₹14.50 Lakh"}
                    </div>
                    <div className="ahc-emi">EMI available</div>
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
