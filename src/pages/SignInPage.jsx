import { useState } from "react";
import { useApp, formatNameFromEmail } from "../context/AppContext";
import { isValidEmail, isValidName } from "../utils/validation";
import Icon from "../components/Icon";
import "./AuthPages.css";

export default function SignInPage() {
  const { navigate, signInWithEmail, accounts, login, showToast } = useApp();
  const [form, setForm] = useState({ email: "", fullName: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const matchedAccount = accounts?.find(
    a => a.email === form.email.trim().toLowerCase()
  );
  const showNameField = isValidEmail(form.email) && !matchedAccount;

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = "Email address is required";
    else if (!isValidEmail(form.email)) e.email = "Enter a valid email (e.g. name@domain.com)";
    if (form.fullName.trim() && !isValidName(form.fullName)) {
      e.fullName = "Enter a valid name (letters only, min 2 characters)";
    }
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Password must be at least 6 characters";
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
      const res = signInWithEmail({
        email: form.email,
        password: form.password,
        fullName: form.fullName
      });
      if (!res.ok) {
        setErrors({ password: res.error });
        showToast(res.error, "warn");
        setLoading(false);
        return;
      }
      const firstName = res.user.name.split(" ")[0];
      showToast(`Welcome back, ${firstName}!`, "success");
      navigate("home");
      setLoading(false);
    }, 450);
  };

  const handleDemo = () => {
    setLoading(true);
    setTimeout(() => {
      login({
        name: "Arjun Patel (Demo Buyer)",
        email: "arjun.patel@carexchange.in",
        phone: "+91 98765 43210",
        city: "Ahmedabad",
        joined: "March 2025",
        role: "Demo Buyer Account"
      });
      showToast("Signed in to Demo Buyer mode", "success");
      navigate("home");
      setLoading(false);
    }, 350);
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
          {/* LEFT SHOWCASE: AUTO.HUNT PREVIEW */}
          <div className="ah-auth-showcase">
            <div className="ah-as-badge">
              <Icon name="shield" size={13} /> 140-Point Technical Certification
            </div>
            <h1>Find, Inspect & Reserve Certified Cars in Gujarat.</h1>
            <p className="ah-as-sub">
              Direct verified deals with zero brokerage, free doorstep test drives, and ₹999 refundable token holds.
            </p>

            {/* Preview Auto.Hunt Cards */}
            <div className="ah-as-cards-preview">
              <div className="ah-mini-card">
                <div className="ahmc-top">
                  <div>
                    <strong>Toyota Camry Hybrid</strong>
                    <span>2022 • Sedan • Automatic</span>
                  </div>
                  <span className="ahmc-score">98/100</span>
                </div>
                <img src="/images/cars/camry.jpg" alt="Toyota Camry" className="ahmc-img" />
                <div className="ahmc-foot">
                  <span className="ahmc-pill blue">Free Test Drive</span>
                  <strong>₹24.50 Lakh</strong>
                </div>
              </div>

              <div className="ah-mini-card">
                <div className="ahmc-top">
                  <div>
                    <strong>Hyundai Creta SX(O)</strong>
                    <span>2023 • SUV • Automatic</span>
                  </div>
                  <span className="ahmc-score">99/100</span>
                </div>
                <img src="/images/cars/creta.jpg" alt="Hyundai Creta" className="ahmc-img" />
                <div className="ahmc-foot">
                  <span className="ahmc-pill mint">140-Pt Certified</span>
                  <strong>₹18.50 Lakh</strong>
                </div>
              </div>
            </div>

            <div className="ah-as-metrics">
              <div><strong>16+</strong><span>Live Vehicles</span></div>
              <div><strong>8,400+</strong><span>Verified Buyers</span></div>
              <div><strong>7 Days</strong><span>Money-Back Trial</span></div>
              <div><strong>0%</strong><span>Commission Fee</span></div>
            </div>
          </div>

          {/* RIGHT FORM CARD */}
          <div className="ah-auth-card">
            {/* Segmented Mode Switcher (Sign In / Register) */}
            <div className="ah-auth-tabs">
              <button className="ah-auth-tab active" type="button">
                Sign In
              </button>
              <button className="ah-auth-tab" type="button" onClick={() => navigate("register")}>
                Create Account
              </button>
            </div>

            <div className="ah-auth-head">
              <h2>Welcome back</h2>
              <p>Sign in to manage test drives, saved cars & ₹999 holds</p>
            </div>

            {/* Instant 1-Click Demo Banner */}
            <div className="ah-demo-banner">
              <div className="ahdb-text">
                <strong><Icon name="zap" size={13} color="#2563eb" /> Instant Demo Mode</strong>
                <span>Sign in immediately as Arjun Patel</span>
              </div>
              <button type="button" className="ahdb-btn" onClick={handleDemo} disabled={loading}>
                1-Click Login
              </button>
            </div>

            <div className="ah-auth-divider">
              <span>or continue with email</span>
            </div>

            <form onSubmit={handleSubmit} className="ah-auth-form" noValidate>
              <div className={`ah-field ${errors.email ? "has-error" : ""}`}>
                <label>Email Address</label>
                <div className="ah-input-box">
                  <Icon name="mail" size={16} />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => set("email", e.target.value)}
                    autoComplete="email"
                  />
                </div>
                {matchedAccount && (
                  <span className="field-valid-hint">
                    <Icon name="check" size={12} /> Registered account: {matchedAccount.name}
                  </span>
                )}
                {errors.email && (
                  <span className="field-error-msg">
                    <Icon name="info" size={12} /> {errors.email}
                  </span>
                )}
              </div>

              {showNameField && (
                <div className={`ah-field ${errors.fullName ? "has-error" : ""}`}>
                  <label>Your Full Name</label>
                  <div className="ah-input-box">
                    <Icon name="user" size={16} />
                    <input
                      type="text"
                      placeholder={formatNameFromEmail(form.email)}
                      value={form.fullName}
                      onChange={e => set("fullName", e.target.value)}
                      autoComplete="name"
                    />
                  </div>
                  {errors.fullName && (
                    <span className="field-error-msg">
                      <Icon name="info" size={12} /> {errors.fullName}
                    </span>
                  )}
                </div>
              )}

              <div className={`ah-field ${errors.password ? "has-error" : ""}`}>
                <div className="ah-field-top">
                  <label>Password</label>
                  <button
                    type="button"
                    className="ah-forgot-btn"
                    onClick={() => showToast("Password reset link sent to your email!", "default")}
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="ah-input-box">
                  <Icon name="lock" size={16} />
                  <input
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => set("password", e.target.value)}
                    autoComplete="current-password"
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

              <button type="submit" className="ah-submit-btn" disabled={loading}>
                {loading ? <><span className="ah-spinner" /> Signing In…</> : "Sign In to CarExchange →"}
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
