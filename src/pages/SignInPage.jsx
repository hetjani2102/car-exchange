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

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: "" })); };

  const validate = () => {
    const e = {};
    if (!form.email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Minimum 6 characters";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      login({ name: "Arjun Patel", email: form.email, phone: "+91 98765 43210", city: "Ahmedabad", joined: "January 2025" });
      showToast("Welcome back! 👋", "success");
      navigate("home");
      setLoading(false);
    }, 1200);
  };

  const handleDemo = () => {
    setForm({ email: "demo@carexchange.in", password: "demo123" });
    setTimeout(() => {
      login({ name: "Demo User", email: "demo@carexchange.in", phone: "+91 90000 00000", city: "Ahmedabad", joined: "March 2025" });
      showToast("Signed in as Demo User", "success");
      navigate("home");
    }, 600);
  };

  return (
    <div className="auth-root">
      <div className="auth-left">
        <div className="auth-brand" onClick={() => navigate("home")}>
          Car<span style={{ color: "#60a5fa" }}>Exchange</span>
        </div>
        <div className="auth-hero-content">
          <h2>Buy & Sell Cars<br />with Confidence</h2>
          <p>Join 8,400+ happy buyers and sellers across Gujarat's most trusted car marketplace.</p>
          <div className="auth-stats">
            {[["1,200+","Active Listings"],["8,400+","Happy Users"],["50+","Cities"],["₹0","Hidden Fees"]].map(([num,label]) => (
              <div key={label} className="auth-stat"><span className="auth-stat-num">{num}</span><span className="auth-stat-label">{label}</span></div>
            ))}
          </div>
          <div className="auth-testimonial">
            <div className="auth-test-text">"Found my dream car in 2 days. The process was completely transparent!"</div>
            <div className="auth-test-author">— Priya Shah, Surat</div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-header">
            <h1>Welcome Back</h1>
            <p>Sign in to your CarExchange account</p>
          </div>

          <button className="demo-btn" onClick={handleDemo}>
            <span>⚡</span> Try Demo Account
          </button>

          <div className="auth-divider"><span>or sign in with email</span></div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className={`auth-field ${errors.email ? "has-error" : ""}`}>
              <label>Email Address</label>
              <div className="auth-input-wrap">
                <Icon name="mail" size={16} />
                <input type="email" placeholder="you@example.com" value={form.email} onChange={e => set("email", e.target.value)} autoComplete="email" />
              </div>
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className={`auth-field ${errors.password ? "has-error" : ""}`}>
              <div className="auth-field-row">
                <label>Password</label>
                <button type="button" className="forgot-link" onClick={() => showToast("Password reset link sent!")}>Forgot password?</button>
              </div>
              <div className="auth-input-wrap">
                <Icon name="lock" size={16} />
                <input type={showPass ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={e => set("password", e.target.value)} autoComplete="current-password" />
                <button type="button" className="toggle-pass" onClick={() => setShowPass(s => !s)}>
                  <Icon name={showPass ? "eyeOff" : "eye"} size={16} />
                </button>
              </div>
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            <button type="submit" className={`auth-submit ${loading ? "loading" : ""}`} disabled={loading}>
              {loading ? <><span className="spinner" /> Signing in…</> : "Sign In →"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <button onClick={() => navigate("register")}>Create one free</button>
          </p>
        </div>
      </div>
    </div>
  );
}
