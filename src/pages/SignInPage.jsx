import { useState } from "react";
import { useApp } from "../context/AppContext";
import Icon from "../components/Icon";
import "./AuthPages.css";

export default function SignInPage() {
  const { navigate, login, showToast } = useApp();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Minimum 6 characters";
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
        name: "Arjun Patel",
        email: form.email,
        phone: "+91 98765 43210",
        city: "Ahmedabad",
        joined: "January 2025"
      });
      showToast("Welcome back, Arjun! 👋", "success");
      navigate("home");
      setLoading(false);
    }, 700);
  };

  const handleDemo = () => {
    setLoading(true);
    setTimeout(() => {
      login({
        name: "Arjun Patel (Demo Buyer)",
        email: "arjun.patel@carexchange.in",
        phone: "+91 98765 43210",
        city: "Ahmedabad",
        joined: "March 2025"
      });
      showToast("Signed in as Demo User (Arjun Patel)", "success");
      navigate("home");
      setLoading(false);
    }, 400);
  };

  const handleGuest = () => {
    showToast("Browsing CarExchange as Guest", "default");
    navigate("home");
  };

  return (
    <div className="auth-root page-enter">
      {/* LEFT SHOWCASE PANEL */}
      <div className="auth-left">
        {/* Brand Header */}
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

        {/* Hero Copy */}
        <div className="auth-hero-content">
          <span className="auth-kicker">Gujarat's #1 Automotive Hub</span>
          <h2>Direct Deals. Certified Cars. Zero Middlemen.</h2>
          <p>
            Sign in to book doorstep test drives, hold vehicles with 100% refundable token, and inspect verified RTO records.
          </p>

          {/* Vehicle Visual Showcase */}
          <div className="auth-car-showcase">
            <img
              src="/images/cars/camry.jpg"
              alt="Toyota Camry Hybrid"
              className="acs-img"
              onError={(e) => { e.currentTarget.src = "/images/cars/creta.jpg"; }}
            />
            <div className="acs-overlay">
              <div className="acs-title">2022 Toyota Camry Hybrid 2.5</div>
              <div className="acs-meta">140-Point Inspected • Ahmedabad Hub • 1st Owner</div>
            </div>
          </div>

          {/* Stat Pillars */}
          <div className="auth-stats">
            <div className="auth-stat">
              <span className="auth-stat-num">140-Pt</span>
              <span className="auth-stat-label">Diagnostic Certified</span>
            </div>
            <div className="auth-stat">
              <span className="auth-stat-num">7 Days</span>
              <span className="auth-stat-label">Money-Back Trial</span>
            </div>
            <div className="auth-stat">
              <span className="auth-stat-num">₹999</span>
              <span className="auth-stat-label">Refundable Token Hold</span>
            </div>
            <div className="auth-stat">
              <span className="auth-stat-num">0%</span>
              <span className="auth-stat-label">Hidden Brokerage</span>
            </div>
          </div>
        </div>

        <div className="auth-footer-note">
          Serving Ahmedabad • Surat • Vadodara • Rajkot • Anand • Bharuch
        </div>
      </div>

      {/* RIGHT AUTH CARD PANEL */}
      <div className="auth-right">
        <div className="auth-card">
          {/* Back to Marketplace Link */}
          <div className="auth-card-top-nav">
            <button className="auth-back-link" onClick={handleGuest}>
              <Icon name="arrowLeft" size={14} /> Back to Marketplace
            </button>
            <span className="auth-step-pill">Sign In / Gateway</span>
          </div>

          <div className="auth-header">
            <h1>Welcome Back</h1>
            <p>Enter your details or use instant 1-click demo access</p>
          </div>

          {/* 1-Click Instant Demo Access */}
          <div className="demo-login-box">
            <div className="dlb-left">
              <span className="dlb-bolt">⚡</span>
              <div>
                <strong>Instant Demo Access</strong>
                <p>Login as verified buyer (Arjun Patel)</p>
              </div>
            </div>
            <button type="button" className="dlb-btn" onClick={handleDemo} disabled={loading}>
              1-Click Sign In
            </button>
          </div>

          <div className="auth-divider">
            <span>or sign in with email</span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className={`auth-field ${errors.email ? "has-error" : ""}`}>
              <label>Email Address</label>
              <div className="auth-input-wrap">
                <Icon name="mail" size={16} />
                <input
                  type="email"
                  placeholder="e.g. arjun.patel@gmail.com"
                  value={form.email}
                  onChange={e => set("email", e.target.value)}
                  autoComplete="email"
                />
              </div>
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className={`auth-field ${errors.password ? "has-error" : ""}`}>
              <div className="auth-field-row">
                <label>Password</label>
                <button
                  type="button"
                  className="forgot-link"
                  onClick={() => showToast("Password reset link sent to your email!", "default")}
                >
                  Forgot?
                </button>
              </div>
              <div className="auth-input-wrap">
                <Icon name="lock" size={16} />
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => set("password", e.target.value)}
                  autoComplete="current-password"
                />
                <button type="button" className="toggle-pass" onClick={() => setShowPass(s => !s)}>
                  <Icon name={showPass ? "eyeOff" : "eye"} size={16} />
                </button>
              </div>
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            <button type="submit" className={`auth-submit ${loading ? "loading" : ""}`} disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" /> Signing in to CarExchange…
                </>
              ) : (
                "Sign In to Your Account →"
              )}
            </button>
          </form>

          {/* Quick guest bypass */}
          <div className="guest-bypass-box">
            <button type="button" className="guest-bypass-btn" onClick={handleGuest}>
              Continue as Guest (Browse All Cars Without Login) →
            </button>
          </div>

          <p className="auth-switch">
            New to CarExchange?{" "}
            <button type="button" onClick={() => navigate("register")}>
              Create a free account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
