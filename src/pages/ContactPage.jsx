import { useState } from "react";
import { useApp } from "../context/AppContext";
import { isValidEmail, isValidIndianPhone, isValidName } from "../utils/validation";
import Icon from "../components/Icon";
import "./ContactPage.css";

export default function ContactPage() {
  const { isDemo, showToast, goBack } = useApp();
  const [form, setForm] = useState({ name: "", email: "", phone: "", hub: "Ahmedabad", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isDemo) {
      showToast("Demo Mode is view-only. Please create an account or sign in to send support inquiries.", "warn");
      return;
    }
    const errs = {};
    if (!isValidName(form.name)) errs.name = "Enter your full name (min 2 letters)";
    if (!isValidEmail(form.email)) errs.email = "Enter a valid email address";
    if (!isValidIndianPhone(form.phone)) errs.phone = "Enter a valid 10-digit Indian mobile (starts with 6–9)";
    if (!form.message.trim() || form.message.trim().length < 10) errs.message = "Please enter at least 10 characters describing your inquiry";

    if (Object.keys(errs).length) {
      setErrors(errs);
      showToast("Please correct the highlighted fields", "warn");
      return;
    }
    setSent(true);
    showToast("Inquiry received! Our regional hub manager will contact you within 2 hours.", "success");
  };

  return (
    <div className="contact-page page-enter">
      {/* HERO */}
      <div className="contact-hero">
        <div className="contact-hero-inner">
          <div className="hero-back-wrap">
            <button className="top-back-pill dark-pill" onClick={goBack} title="Go back">
              <Icon name="arrowLeft" size={13} /> Back to Marketplace
            </button>
          </div>
          <span className="contact-tag">Direct Hub Support</span>
          <h1>We're Here to Help You Find or Sell Your Car</h1>
          <p>Have inquiries about our 140-point inspection, loan pre-approval, or booking an evaluation? Our Gujarat team is at your service.</p>
        </div>
      </div>

      <div className="contact-body">
        <div className="contact-inner">
          {/* QUICK INFO CARDS */}
          <div className="contact-info-grid">
            <div className="cinfo-card">
              <div className="cinfo-icon"><Icon name="phone" size={20} /></div>
              <div className="cinfo-label">Central Telephone</div>
              <div className="cinfo-val">+91 (079) 4000 8899</div>
              <div className="cinfo-sub">Mon–Sat, 9:00 AM – 8:00 PM</div>
            </div>

            <div className="cinfo-card">
              <div className="cinfo-icon"><Icon name="mail" size={20} /></div>
              <div className="cinfo-label">Customer Desk</div>
              <div className="cinfo-val">support@carexchange.in</div>
              <div className="cinfo-sub">Average response under 2 hours</div>
            </div>

            <div className="cinfo-card">
              <div className="cinfo-icon"><Icon name="mapPin" size={20} /></div>
              <div className="cinfo-label">Gujarat Headquarters</div>
              <div className="cinfo-val">SG Highway, Ahmedabad</div>
              <div className="cinfo-sub">Opp. Iscon Mega Mall, 380054</div>
            </div>

            <div className="cinfo-card">
              <div className="cinfo-icon"><Icon name="messageCircle" size={20} /></div>
              <div className="cinfo-label">Instant WhatsApp</div>
              <div className="cinfo-val">+91 98765 43210</div>
              <div className="cinfo-sub">Instant valuation assistance</div>
            </div>
          </div>

          <div className="contact-grid">
            {/* CONTACT FORM */}
            <div className="contact-form-wrap">
              <div className="cf-header">
                <h2>Connect With a Certified Specialist</h2>
                <p>Send your query or request a call-back from our technical evaluation desk.</p>
              </div>

              {sent ? (
                <div className="cf-success">
                  <div className="cfs-icon">✓</div>
                  <h3>Message Dispatched!</h3>
                  <p>Thank you for reaching out. A dedicated CarExchange representative will call you shortly.</p>
                  <button className="cfs-btn" onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", hub: "Ahmedabad", message: "" }); }}>
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="c-form" noValidate>
                  <div className="form-two-col">
                    <div className={`cf-field ${errors.name ? "has-error" : ""}`}>
                      <label>Your Full Name *</label>
                      <input
                        placeholder="e.g. Arjun Patel"
                        value={form.name}
                        onChange={e => set("name", e.target.value)}
                      />
                      {errors.name && (
                        <span className="field-error-msg"><Icon name="info" size={12} /> {errors.name}</span>
                      )}
                    </div>

                    <div className={`cf-field ${errors.email ? "has-error" : ""}`}>
                      <label>Email Address *</label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={form.email}
                        onChange={e => set("email", e.target.value)}
                      />
                      {errors.email && (
                        <span className="field-error-msg"><Icon name="info" size={12} /> {errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-two-col">
                    <div className={`cf-field ${errors.phone ? "has-error" : ""}`}>
                      <label>Contact Phone (WhatsApp) *</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 00000"
                        value={form.phone}
                        onChange={e => set("phone", e.target.value)}
                      />
                      {errors.phone && (
                        <span className="field-error-msg"><Icon name="info" size={12} /> {errors.phone}</span>
                      )}
                    </div>

                    <div className="cf-field">
                      <label>Nearest Gujarat Regional Hub</label>
                      <select value={form.hub} onChange={e => set("hub", e.target.value)}>
                        <option value="Ahmedabad">Ahmedabad (SG Highway)</option>
                        <option value="Surat">Surat (Ring Road Hub)</option>
                        <option value="Vadodara">Vadodara (Alkapuri Center)</option>
                        <option value="Rajkot">Rajkot (150ft Ring Rd)</option>
                        <option value="Anand">Anand / Kheda Hub</option>
                      </select>
                    </div>
                  </div>

                  <div className={`cf-field ${errors.message ? "has-error" : ""}`}>
                    <label>How Can We Help You? *</label>
                    <textarea
                      rows={4}
                      placeholder="Ask about a specific car listing, schedule a doorstep valuation, or inquire about loan assistance..."
                      value={form.message}
                      onChange={e => set("message", e.target.value)}
                    />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      {errors.message ? (
                        <span className="field-error-msg"><Icon name="info" size={12} /> {errors.message}</span>
                      ) : (
                        <span className="field-valid-hint">Minimum 10 characters</span>
                      )}
                      <span className={`field-char-count ${form.message.trim().length >= 10 ? "ok" : ""}`}>
                        {form.message.trim().length}/10+
                      </span>
                    </div>
                  </div>

                  <button type="submit" className="cf-submit-btn">
                    Send Inquiry →
                  </button>
                </form>
              )}
            </div>

            {/* REGIONAL HUBS DIRECTORY */}
            <div className="hubs-sidebar">
              <h3>Regional Inspection Centers</h3>
              <p className="hs-subtitle">Visit our official showrooms for on-the-spot vehicle inspection & test drives.</p>

              <div className="hubs-list">
                <div className="hub-card">
                  <h4>Ahmedabad Flagship Center</h4>
                  <p>Plot 42, SG Highway, Near Titanium Square, Bodakdev, Ahmedabad 380054</p>
                  <div className="hub-timing"><Icon name="calendar" size={12} /> Open Daily: 9:30 AM – 8:00 PM</div>
                </div>

                <div className="hub-card">
                  <h4>Surat Experience Hub</h4>
                  <p>Shop 101, Luxuria Business Hub, Ring Road, Surat 395002</p>
                  <div className="hub-timing"><Icon name="calendar" size={12} /> Open Daily: 10:00 AM – 7:30 PM</div>
                </div>

                <div className="hub-card">
                  <h4>Vadodara Inspection Station</h4>
                  <p>Opp. Express Hotel, R.C. Dutt Road, Alkapuri, Vadodara 390007</p>
                  <div className="hub-timing"><Icon name="calendar" size={12} /> Mon–Sat: 9:30 AM – 7:00 PM</div>
                </div>

                <div className="hub-card">
                  <h4>Rajkot Technical Desk</h4>
                  <p>Near Indira Circle, 150 Feet Ring Road, Rajkot 360005</p>
                  <div className="hub-timing"><Icon name="calendar" size={12} /> Mon–Sat: 10:00 AM – 7:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
