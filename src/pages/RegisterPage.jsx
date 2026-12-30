import { useState } from "react";
import { useApp } from "../context/AppContext";
import { isValidEmail, isValidIndianPhone, isValidName } from "../utils/validation";
import Icon from "../components/Icon";
import "./AuthPages.css";

const CITIES = ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Anand", "Bharuch", "Jamnagar", "Bhavnagar"];

export default function RegisterPage() {
  const { navigate, registerAccount, showToast } = useApp();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Ahmedabad",
    password: "",
    confirm: ""
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!isValidName(form.name)) e.name = "Enter your full name (min 2 letters)";
    if (!isValidEmail(form.email)) e.email = "Enter a valid email address";
    if (!isValidIndianPhone(form.phone)) e.phone = "Enter a valid 10-digit mobile (starts with 6–9)";
    if (!form.city) e.city = "Select your Gujarat city";
    if (!form.password || form.password.length < 6) e.password = "Minimum 6 characters required";
    if (!form.confirm || form.password !== form.confirm) e.confirm = "Passwords do not match";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const res = registerAccount({
        name: form.name,
        email: form.email,
        phone: form.phone,
        city: form.city,
        password: form.password
      });
      if (!res.ok) {
        setErrors({ email: res.error });
        showToast(res.error, "warn");
        setLoading(false);
        return;
      }
      showToast(`Account created! Welcome, ${res.user.name.split(" ")[0]}`, "success");
      navigate("home");
      setLoading(false);
    }, 500);
  };

  const handleGuest = () => {
    showToast("Browsing CarExchange as Guest", "default");
    navigate("home");
  };

  return (
    <div className="ah-auth-shell page-enter">
      {/* AUTO.HUNT DARK OBSIDIAN TOP BAR */}
      <header className="ah-auth-topbar">
        <div className="ah-atb-inner">
          <div className="ah-atb-loc">
            <Icon name="mapPin" size={13} color="#38bdf8" />
            <span>Ahmedabad & 50+ Gujarat Hubs</span>
          </div>

          <div className="ah-atb-brand" onClick={handleGuest}>
            <div className="ah-atb-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <span>Car<span className="ah-atb-accent">Exchange</span></span>
          </div>

          <button className="ah-atb-guest-btn" onClick={handleGuest}>
            Explore Inventory →
          </button>
        </div>
      </header>

      {/* MAIN LIGHT-CANVAS AUTH WORKSPACE */}
      <div className="ah-auth-workspace">
        <div className="ah-auth-container">
          {/* LEFT SHOWCASE */}
          <div className="ah-auth-showcase">
            <div className="ah-as-badge">
              <Icon name="shield" size={13} /> Zero Brokerage Marketplace
            </div>
            <h1>Create Your Free CarExchange Account.</h1>
            <p className="ah-as-sub">
              List your car in 2 minutes with instant VAHAN plate auto-fill, or reserve certified cars for ₹999 with 100% money-back protection.
            </p>

            <div className="ah-as-cards-preview">
              <div className="ah-mini-card">
                <div className="ahmc-top">
                  <div>
                    <strong>Maruti Swift ZXi+</strong>
                    <span>2021 • Hatchback • Manual</span>
                  </div>
                  <span className="ahmc-score">92/100</span>
                </div>
                <img src="/images/cars/swift.jpg" alt="Maruti Swift" className="ahmc-img" />
                <div className="ahmc-foot">
                  <span className="ahmc-pill blue">Budget Pick</span>
                  <strong>₹6.80 Lakh</strong>
                </div>
              </div>

              <div className="ah-mini-card">
                <div className="ahmc-top">
                  <div>
                    <strong>Mahindra Thar LX 4x4</strong>
                    <span>2022 • SUV • Diesel</span>
                  </div>
                  <span className="ahmc-score">95/100</span>
                </div>
                <img src="/images/cars/thar.jpg" alt="Mahindra Thar" className="ahmc-img" />
                <div className="ahmc-foot">
                  <span className="ahmc-pill coral">Hot Deal</span>
                  <strong>₹15.20 Lakh</strong>
                </div>
              </div>
            </div>

            <div className="ah-as-metrics">
              <div><strong>₹0</strong><span>Listing Fee</span></div>
              <div><strong>50+</strong><span>Gujarat Cities</span></div>
              <div><strong>140-Pt</strong><span>Tech Check</span></div>
              <div><strong>4.9★</strong><span>Buyer Rating</span></div>
            </div>
          </div>

          {/* RIGHT FORM CARD */}
          <div className="ah-auth-card wide">
            <div className="ah-auth-tabs">
              <button className="ah-auth-tab" type="button" onClick={() => navigate("signin")}>
                Sign In
              </button>
              <button className="ah-auth-tab active" type="button">
                Create Account
              </button>
            </div>

            <div className="ah-auth-head">
              <h2>Get started free</h2>
              <p>Join 8,400+ verified buyers and sellers in Gujarat</p>
            </div>

            <form onSubmit={handleSubmit} className="ah-auth-form" noValidate>
              <div className="ah-form-row">
                <div className={`ah-field ${errors.name ? "has-error" : ""}`}>
                  <label>Full Name *</label>
                  <div className="ah-input-box">
                    <Icon name="user" size={16} />
                    <input
                      placeholder="Your full name"
                      value={form.name}
                      onChange={e => set("name", e.target.value)}
                    />
                  </div>
                  {errors.name && (
                    <span className="field-error-msg">
                      <Icon name="info" size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                <div className={`ah-field ${errors.phone ? "has-error" : ""}`}>
                  <label>Mobile Number *</label>
                  <div className="ah-input-box">
                    <Icon name="phone" size={16} />
                    <input
                      type="tel"
                      placeholder="98765 43210"
                      value={form.phone}
                      onChange={e => set("phone", e.target.value)}
                    />
                  </div>
                  {errors.phone && (
                    <span className="field-error-msg">
                      <Icon name="info" size={12} /> {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="ah-form-row">
                <div className={`ah-field ${errors.email ? "has-error" : ""}`}>
                  <label>Email Address *</label>
                  <div className="ah-input-box">
                    <Icon name="mail" size={16} />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={e => set("email", e.target.value)}
                    />
                  </div>
                  {errors.email && (
                    <span className="field-error-msg">
                      <Icon name="info" size={12} /> {errors.email}
                    </span>
                  )}
                </div>

                <div className="ah-field">
                  <label>Gujarat Hub City *</label>
                  <div className="ah-input-box">
                    <Icon name="mapPin" size={16} />
                    <select value={form.city} onChange={e => set("city", e.target.value)}>
                      {CITIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="ah-form-row">
                <div className={`ah-field ${errors.password ? "has-error" : ""}`}>
                  <label>Password (6+ chars) *</label>
                  <div className="ah-input-box">
                    <Icon name="lock" size={16} />
                    <input
                      type={showPass ? "text" : "password"}
                      placeholder="••••••••"
                      value={form.password}
                      onChange={e => set("password", e.target.value)}
                    />
                    <button type="button" className="ah-eye-btn" onClick={() => setShowPass(s => !s)}>
                      <Icon name={showPass ? "eyeOff" : "eye"} size={16} />
                    </button>
                  </div>
                  {errors.password && (
                    <span className="field-error-msg">
                      <Icon name="info" size={12} /> {errors.password}
                    </span>
                  )}
                </div>

                <div className={`ah-field ${errors.confirm ? "has-error" : ""}`}>
                  <label>Confirm Password *</label>
                  <div className="ah-input-box">
                    <Icon name="lock" size={16} />
                    <input
                      type={showPass ? "text" : "password"}
                      placeholder="••••••••"
                      value={form.confirm}
                      onChange={e => set("confirm", e.target.value)}
                    />
                  </div>
                  {errors.confirm ? (
                    <span className="field-error-msg">
                      <Icon name="info" size={12} /> {errors.confirm}
                    </span>
                  ) : form.confirm && form.confirm === form.password && form.password.length >= 6 ? (
                    <span className="field-valid-hint">
                      <Icon name="check" size={12} /> Passwords match
                    </span>
                  ) : null}
                </div>
              </div>

              <button type="submit" className="ah-submit-btn" disabled={loading}>
                {loading ? <><span className="ah-spinner" /> Creating Account…</> : "Create Account & Browse Cars →"}
              </button>
            </form>

            <button type="button" className="ah-guest-continue-btn" onClick={handleGuest}>
              Continue as Guest (Browse Cars Without Login) →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
