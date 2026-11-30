import { useState } from "react";
import { useApp } from "../context/AppContext";
import Icon from "../components/Icon";
import "./AuthPages.css";

const CITIES = ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Anand", "Bharuch", "Jamnagar", "Bhavnagar"];

export default function RegisterPage() {
  const { navigate, login, showToast } = useApp();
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
  const [agreed, setAgreed] = useState(true);

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.name || form.name.length < 2) e.name = "Enter your full name";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone || form.phone.length < 10) e.phone = "Enter a 10-digit phone number";
    if (!form.city) e.city = "Select your Gujarat city";
    if (!form.password || form.password.length < 6) e.password = "Minimum 6 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    if (!agreed) e.agreed = "Please agree to the terms";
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
      login({
        name: form.name,
        email: form.email,
        phone: form.phone.startsWith("+91") ? form.phone : `+91 ${form.phone}`,
        city: form.city,
        joined: "March 2025"
      });
      showToast("Account created successfully! Welcome to CarExchange 🎉", "success");
      navigate("home");
      setLoading(false);
    }, 800);
  };

  const handleGuest = () => {
    showToast("Browsing CarExchange as Guest", "default");
    navigate("home");
  };

  return (
    <div className="auth-root page-enter">
      {/* LEFT PANEL */}
      <div className="auth-left">
        <div className="auth-top-nav">
          <div className="auth-brand" onClick={() => navigate("home")}>
            <div className="auth-logo-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <span>Car<span style={{ color: "#38bdf8" }}>Exchange</span></span>
          </div>

          <button className="auth-guest-pill" onClick={handleGuest}>
            Explore as Guest →
          </button>
        </div>

        <div className="auth-hero-content">
          <span className="auth-kicker">Join 8,400+ Verified Motorists</span>
          <h2>Your Gateway to Certified Used Cars in Gujarat</h2>
          <p>
            Create your account to unlock free doorstep test drive scheduling, ₹999 vehicle hold reservations, and instant sell valuations.
          </p>

          <div className="auth-car-showcase">
            <img
              src="/images/cars/creta.jpg"
              alt="Hyundai Creta SX(O)"
              className="acs-img"
              onError={(e) => { e.currentTarget.src = "/images/cars/camry.jpg"; }}
            />
            <div className="acs-overlay">
              <div className="acs-title">2023 Hyundai Creta SX(O) Turbo</div>
              <div className="acs-meta">Vadodara Hub Center • Certified Pass 99/100</div>
            </div>
          </div>

          <div className="auth-stats">
            <div className="auth-stat">
              <span className="auth-stat-num">16+</span>
              <span className="auth-stat-label">In-Stock Models</span>
            </div>
            <div className="auth-stat">
              <span className="auth-stat-num">100%</span>
              <span className="auth-stat-label">RC Transfer Support</span>
            </div>
          </div>
        </div>

        <div className="auth-footer-note">
          Verified Buyer & Seller Protection Guaranteed
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="auth-right">
        <div className="auth-card wide">
          <div className="auth-card-top-nav">
            <button className="auth-back-link" onClick={handleGuest}>
              <Icon name="arrowLeft" size={14} /> Back to Marketplace
            </button>
            <span className="auth-step-pill">New Account Registration</span>
          </div>

          <div className="auth-header">
            <h1>Create Free Account</h1>
            <p>Direct buyer & seller access — zero commissions</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-two-col">
              <div className={`auth-field ${errors.name ? "has-error" : ""}`}>
                <label>Full Name *</label>
                <div className="auth-input-wrap">
                  <Icon name="user" size={16} />
                  <input
                    placeholder="e.g. Arjun Patel"
                    value={form.name}
                    onChange={e => set("name", e.target.value)}
                  />
                </div>
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className={`auth-field ${errors.phone ? "has-error" : ""}`}>
                <label>Mobile Number *</label>
                <div className="auth-input-wrap">
                  <Icon name="phone" size={16} />
                  <input
                    placeholder="98765 43210"
                    value={form.phone}
                    onChange={e => set("phone", e.target.value)}
                  />
                </div>
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-two-col">
              <div className={`auth-field ${errors.email ? "has-error" : ""}`}>
                <label>Email Address *</label>
                <div className="auth-input-wrap">
                  <Icon name="mail" size={16} />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => set("email", e.target.value)}
                  />
                </div>
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="auth-field">
                <label>Your City (Gujarat Hub) *</label>
                <div className="auth-input-wrap select-wrap">
                  <Icon name="mapPin" size={16} />
                  <select value={form.city} onChange={e => set("city", e.target.value)}>
                    {CITIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="form-two-col">
              <div className={`auth-field ${errors.password ? "has-error" : ""}`}>
                <label>Password (Min. 6 chars) *</label>
                <div className="auth-input-wrap">
                  <Icon name="lock" size={16} />
                  <input
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => set("password", e.target.value)}
                  />
                </div>
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>

              <div className={`auth-field ${errors.confirm ? "has-error" : ""}`}>
                <label>Confirm Password *</label>
                <div className="auth-input-wrap">
                  <Icon name="lock" size={16} />
                  <input
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    value={form.confirm}
                    onChange={e => set("confirm", e.target.value)}
                  />
                </div>
                {errors.confirm && <span className="field-error">{errors.confirm}</span>}
              </div>
            </div>

            <button type="submit" className={`auth-submit ${loading ? "loading" : ""}`} disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" /> Creating your account…
                </>
              ) : (
                "Create Account & Explore Inventory →"
              )}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <button type="button" onClick={() => navigate("signin")}>
              Sign In here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
