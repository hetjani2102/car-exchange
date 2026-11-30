import { useApp } from "../context/AppContext";
import Icon from "../components/Icon";
import "./AboutPage.css";

export default function AboutPage() {
  const { navigate, goBack } = useApp();

  return (
    <div className="about-page page-enter">
      <div className="page-top-back-row" style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 24px 0" }}>
        <button className="top-back-pill" onClick={goBack} title="Go back">
          <Icon name="arrowLeft" size={13} /> Back to Marketplace
        </button>
      </div>

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <span className="section-label-glow">Gujarat's Auto Tech Pioneer</span>
          <h1>Transforming How India Buys & Sells Pre-Owned Vehicles</h1>
          <p>
            CarExchange was founded with a singular, uncompromising mission: eliminate dishonest middleman markups and bring complete 140-point technical transparency to the pre-owned automobile industry.
          </p>
          <div className="about-hero-stats">
            <div className="ahs-item">
              <span className="ahs-num">1,200+</span>
              <span className="ahs-label">Inspected Listings</span>
            </div>
            <div className="ahs-item">
              <span className="ahs-num">8,400+</span>
              <span className="ahs-label">Satisfied Buyers</span>
            </div>
            <div className="ahs-item">
              <span className="ahs-num">50+</span>
              <span className="ahs-label">Gujarat Cities</span>
            </div>
            <div className="ahs-item">
              <span className="ahs-num">₹0</span>
              <span className="ahs-label">Commission Fee</span>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS / MISSION */}
      <section className="about-section">
        <div className="about-section-inner">
          <div className="mission-grid">
            <div className="mission-text-side">
              <span className="section-label">Our Philosophy</span>
              <h2>Direct Deals. Certified Quality. Absolute Integrity.</h2>
              <p>
                Traditional used car markets in India have suffered from hidden accident damages, odometer rollbacks, and inflated commission cuts taken by local brokers.
              </p>
              <p style={{ marginTop: 14 }}>
                At CarExchange, every car undergoes our signature 140-point diagnostic check before being certified. Buyers and sellers connect directly with complete background verification, RTO NOC assistance, and 7-day money-back assurance.
              </p>
              <button className="about-cta-btn" onClick={() => navigate("browse")}>
                Explore Certified Cars <Icon name="arrowRight" size={14} />
              </button>
            </div>

            <div className="mission-visual-grid">
              <div className="mission-card">
                <div className="mc-icon-wrap">
                  <Icon name="shield" size={24} />
                </div>
                <h3>140-Point Inspection</h3>
                <p>Every engine, gearbox, electrical component, and frame integrity verified by master technicians.</p>
              </div>

              <div className="mission-card">
                <div className="mc-icon-wrap">
                  <Icon name="award" size={24} />
                </div>
                <h3>Zero Brokerage</h3>
                <p>No arbitrary agent commissions. The price you see is the transparent deal between buyer and seller.</p>
              </div>

              <div className="mission-card">
                <div className="mc-icon-wrap">
                  <Icon name="check" size={24} />
                </div>
                <h3>7-Day Money Back</h3>
                <p>If your certified car doesn't perform to our certified inspection checklist, return it hassle-free.</p>
              </div>

              <div className="mission-card">
                <div className="mc-icon-wrap">
                  <Icon name="calendar" size={24} />
                </div>
                <h3>RTO & RC Transfer</h3>
                <p>Dedicated paperwork specialists handle regional Gujarat RTO transfer with zero legal headaches.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section className="about-section bg-subtle">
        <div className="about-section-inner">
          <div className="section-head centered">
            <span className="section-label">Automotive & Engineering Leadership</span>
            <h2>Meet the Minds Behind CarExchange</h2>
            <p>Combining decades of automotive engineering, fintech architecture, and Gujarat operations.</p>
          </div>

          <div className="team-grid">
            {[
              {
                name: "Arjun Patel",
                role: "Chief Executive Officer",
                city: "Ahmedabad",
                avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
                bio: "12+ years in automotive manufacturing & dealership chain operations across Western India."
              },
              {
                name: "Priya Shah",
                role: "Chief Technology Officer",
                city: "Surat",
                avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80",
                bio: "Former lead engineer at top fintech platforms, building secure verification & escrow systems."
              },
              {
                name: "Rohan Mehta",
                role: "Head of Technical Inspection",
                city: "Vadodara",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
                bio: "Certified ASE Master Automobile Technician with 15 years experience in German & Japanese cars."
              },
              {
                name: "Sneha Desai",
                role: "VP of Customer Operations",
                city: "Rajkot",
                avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
                bio: "Champion of customer trust, overseeing RTO legal documentation desks and doorstep evaluations."
              }
            ].map(t => (
              <div key={t.name} className="team-card">
                <img src={t.avatar} alt={t.name} className="tc-photo" />
                <div className="tc-name">{t.name}</div>
                <div className="tc-role">{t.role}</div>
                <div className="tc-city"><Icon name="mapPin" size={12} /> {t.city}, Gujarat</div>
                <p className="tc-bio">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta-section">
        <div className="about-cta-box">
          <h2>Ready to Find Your Next Verified Vehicle?</h2>
          <p>Join thousands of happy Gujarat car buyers. Search certified cars with 7-day money-back guarantee today.</p>
          <div className="acb-btns">
            <button className="acb-primary" onClick={() => navigate("browse")}>
              Browse Inventory Now →
            </button>
            <button className="acb-outline" onClick={() => navigate("sell")}>
              Sell Your Vehicle Free
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
