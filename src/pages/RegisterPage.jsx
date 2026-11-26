import { useState } from "react";
import { useApp } from "../context/AppContext";
import Icon from "../components/Icon";
import "./AuthPages.css";

export default function RegisterPage() {
  const { navigate, login, showToast } = useApp();
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [agreed, setAgreed] = useState(false);

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: "" })); };

  const validate = () => {
    const e = {};
    if (!form.name || form.name.length < 2) e.name = "Enter your full name";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone || form.phone.length < 10) e.phone = "Enter a valid phone number";
    if (!form.city) e.city = "Select your city";
    if (!form.password || form.password.length < 6) e.password = "Minimum 6 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    if (!agreed) e.agreed = "Please agree to the terms";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      login({ name: form.name, email: form.email, phone: form.phone, city: form.city, joined: "March 2025" });
      showToast("Account created! Welcome 🎉", "success");
      navigate("home");
      setLoading(false);
    }, 1400);
  };

  const CITIES = ["Ahmedabad","Surat","Vadodara","Rajkot","Gandhinagar","Anand","Bharuch","Jamnagar","Bhavnagar","Mehsana"];

  return (
    <div className="auth-root">
      <div className="auth-left">
        <div className="auth-brand" onClick={() => navigate("home")}>
          Car<span style={{ color: "#60a5fa" }}>Exchange</span>
        </div>
        <div className="auth-hero-content">
          <h2>Join Gujarat's<br />Largest Car<br />Marketplace</h2>
          <p>Create a free account and start buying or selling cars today.</p>
          <div className="auth-benefits">
            {[
              ["🔒","Verified Listings","All sellers are verified"],
              ["💸","Zero Commission","No hidden charges"],
              ["📱","Direct Connect","Call sellers directly"],
              ["⭐","Trusted Reviews","Real buyer feedback"],
            ].map(([icon, title, desc]) => (
              <div key={title} className="auth-benefit">
                <span className="benefit-icon">{icon}</span>
                <div><div className="benefit-title">{title}</div><div className="benefit-desc">{desc}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card wide">
          <div className="auth-header">
            <h1>Create Account</h1>
            <p>It's free — no credit card needed</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-two-col">
              <div className={`auth-field ${errors.name ? "has-error" : ""}`}>
                <label>Full Name</label>
                <div className="auth-input-wrap">
                  <Icon name="user" size={16} />
                  <input placeholder="Arjun Patel" value={form.name} onChange={e => set("name", e.target.value)} />
                </div>
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className={`auth-field ${errors.phone ? "has-error" : ""}`}>
                <label>Phone Number</label>
                <div className="auth-input-wrap">
                  <Icon name="phone" size={16} />
                  <input placeholder="+91 98765 43210" value={form.phone} onChange={e => set("phone", e.target.value)} />
                </div>
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
            </div>

            <div className={`auth-field ${errors.email ? "has-error" : ""}`}>
              <label>Email Address</label>
              <div className="auth-input-wrap">
                <Icon name="mail" size={16} />
                <input type="email" placeholder="you@example.com" value={form.email} onChange={e => set("email", e.target.value)} />
              </div>
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className={`auth-field ${errors.city ? "has-error" : ""}`}>
              <label>City</label>
              <div className="auth-input-wrap">
                <Icon name="mapPin" size={16} />
                <select value={form.city} onChange={e => set("city", e.target.value)}>
                  <option value="">Select your city</option>
                  {CITIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              {errors.city && <span className="field-error">{errors.city}</span>}
            </div>

            <div className="form-two-col">
              <div className={`auth-field ${errors.password ? "has-error" : ""}`}>
                <label>Password</label>
                <div className="auth-input-wrap">
                  <Icon name="lock" size={16} />
                  <input type={showPass ? "text" : "password"} placeholder="Min 6 characters" value={form.password} onChange={e => set("password", e.target.value)} />
                  <button type="button" className="toggle-pass" onClick={() => setShowPass(s => !s)}>
                    <Icon name={showPass ? "eyeOff" : "eye"} size={15} />
                  </button>
                </div>
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>

              <div className={`auth-field ${errors.confirm ? "has-error" : ""}`}>
                <label>Confirm Password</label>
                <div className="auth-input-wrap">
                  <Icon name="lock" size={16} />
                  <input type="password" placeholder="Repeat password" value={form.confirm} onChange={e => set("confirm", e.target.value)} />
                </div>
                {errors.confirm && <span className="field-error">{errors.confirm}</span>}
              </div>
            </div>

            <div className="terms-row">
              <button type="button" className={`checkbox ${agreed ? "checked" : ""}`} onClick={() => { setAgreed(a => !a); setErrors(e => ({...e, agreed:""})); }}>
                {agreed && <Icon name="check" size={11} />}
              </button>
              <span>I agree to the <button type="button" className="text-link">Terms of Service</button> and <button type="button" className="text-link">Privacy Policy</button></span>
            </div>
            {errors.agreed && <span className="field-error">{errors.agreed}</span>}

            <button type="submit" className={`auth-submit ${loading ? "loading" : ""}`} disabled={loading}>
              {loading ? <><span className="spinner" /> Creating Account…</> : "Create Free Account →"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <button onClick={() => navigate("signin")}>Sign in</button>
          </p>
        </div>
      </div>
    </div>
  );
}
