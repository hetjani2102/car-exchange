import { useState } from "react";
import { useApp, getInitials } from "../context/AppContext";
import { formatPrice, LOCATIONS } from "../data/cars";
import { isValidName, isValidIndianPhone, isFutureOrTodayDate } from "../utils/validation";
import { CarCard } from "../components/CarCard";
import BrandMark from "../components/BrandMark";
import Icon from "../components/Icon";
import "./ProfilePage.css";

const CITIES = LOCATIONS.filter(l => l !== "All");
const TIME_SLOTS = ["10:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "06:00 PM"];

export default function ProfilePage() {
  const {
    user,
    isDemo,
    logout,
    exitDemoToAuth,
    navigate,
    goBack,
    cars,
    wishlist,
    bookings,
    reservations,
    loanApplications,
    updateUserProfile,
    cancelReservation,
    cancelBooking,
    rescheduleBooking,
    toggleListingStatus,
    deleteListing
  } = useApp();

  const [activeTab, setActiveTab] = useState(
    reservations?.length > 0 ? "reservations" : bookings?.length > 0 ? "bookings" : "listings"
  );

  // Edit Profile modal state
  const [editOpen, setEditOpen] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    phone: (user?.phone || "").replace(/^\+91\s*/, ""),
    city: user?.city || "Ahmedabad",
    role: user?.role || "Verified Buyer & Seller",
    bio: user?.bio || ""
  });
  const [profileErrors, setProfileErrors] = useState({});

  // Inline booking reschedule state
  const [rescheduleId, setRescheduleId] = useState(null);
  const [rescheduleForm, setRescheduleForm] = useState({
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    time: "11:30 AM"
  });
  const [rescheduleErr, setRescheduleErr] = useState("");

  // Confirm delete state
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  if (!user) {
    navigate("signin");
    return null;
  }

  if (isDemo) {
    return (
      <div className="ah-profile-page page-enter">
        <div className="ahp-top-strip">
          <div className="ahp-strip-inner">
            <button className="ahp-back-btn" onClick={goBack}>
              <Icon name="arrowLeft" size={15} /> Back
            </button>
            <span className="ahp-breadcrumb">
              <Icon name="lock" size={13} color="#38bdf8" /> View-Only Demo Session
            </span>
          </div>
        </div>
        <div className="ahp-container">
          <div className="ahp-empty" style={{ background: "#ffffff", borderStyle: "solid", borderColor: "#e6e8ec" }}>
            <div className="ahp-empty-icon"><Icon name="lock" size={26} /></div>
            <h3>Demo Mode (View-Only Access)</h3>
            <p>
              Bookings, ₹999 vehicle holds, saved wishlist, car listings, and loan applications are only available to signed-in members. Create a free account to unlock full marketplace access.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
              <button className="ahp-btn primary" onClick={() => exitDemoToAuth("register")}>
                Create Free Account →
              </button>
              <button className="ahp-btn secondary" onClick={() => exitDemoToAuth("signin")}>
                Sign In with Email
              </button>
              <button className="ahp-btn secondary" onClick={() => navigate("browse")}>
                Browse Cars
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const emailKey = user.email?.toLowerCase();
  const myListings = cars.filter(
    c =>
      (emailKey && c.ownerEmail === emailKey) ||
      (c.id > 100 && c.seller?.toLowerCase().startsWith(user.name.toLowerCase()))
  );

  const openCarDetail = (carId) => {
    const match = cars.find(c => c.id === carId);
    if (match) {
      navigate("detail", match);
    } else {
      navigate("browse");
    }
  };

  const openEditModal = () => {
    setProfileForm({
      name: user.name || "",
      phone: (user.phone || "").replace(/^\+91\s*/, ""),
      city: user.city || "Ahmedabad",
      role: user.role || "Verified Buyer & Seller",
      bio: user.bio || `CarExchange member in ${user.city || "Ahmedabad"}, Gujarat.`
    });
    setProfileErrors({});
    setEditOpen(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const errs = {};
    if (!isValidName(profileForm.name)) errs.name = "Enter a valid full name (min 2 letters)";
    if (profileForm.phone.trim() && !isValidIndianPhone(profileForm.phone)) {
      errs.phone = "Enter a valid 10-digit Indian mobile (starts with 6–9)";
    }
    if (Object.keys(errs).length) {
      setProfileErrors(errs);
      return;
    }
    updateUserProfile({
      name: profileForm.name.trim(),
      phone: profileForm.phone.trim(),
      city: profileForm.city,
      role: profileForm.role,
      bio: profileForm.bio.trim()
    });
    setEditOpen(false);
  };

  const startReschedule = (booking) => {
    setRescheduleId(booking.id);
    setRescheduleForm({
      date: booking.date || new Date(Date.now() + 86400000).toISOString().split("T")[0],
      time: booking.time || "11:30 AM"
    });
    setRescheduleErr("");
  };

  const submitReschedule = (bookingId) => {
    if (!isFutureOrTodayDate(rescheduleForm.date)) {
      setRescheduleErr("Please pick today or a future date");
      return;
    }
    rescheduleBooking(bookingId, rescheduleForm.date, rescheduleForm.time);
    setRescheduleId(null);
    setRescheduleErr("");
  };

  return (
    <div className="ah-profile-page page-enter">
      {/* Top Action Strip */}
      <div className="ahp-top-strip">
        <div className="ahp-strip-inner">
          <button className="ahp-back-btn" onClick={goBack}>
            <Icon name="arrowLeft" size={15} /> Back
          </button>
          <span className="ahp-breadcrumb">
            <Icon name="shield" size={13} color="#10b981" /> Account Dashboard · {user.email}
          </span>
        </div>
      </div>

      <div className="ahp-container">
        {/* EXECUTIVE PROFILE HEADER CARD */}
        <section className="ahp-header-card">
          <div className="ahp-hc-main">
            <div className="ahp-avatar">{getInitials(user.name)}</div>
            <div className="ahp-identity">
              <div className="ahp-name-row">
                <h1>{user.name}</h1>
                <span className="ahp-verified-pill">
                  <Icon name="check" size={11} /> {user.role || "Verified Member"}
                </span>
              </div>
              <p className="ahp-bio">{user.bio || `Verified CarExchange buyer & seller in ${user.city || "Ahmedabad"}, Gujarat.`}</p>
              <div className="ahp-meta-row">
                <span><Icon name="mail" size={13} /> {user.email}</span>
                <span><Icon name="phone" size={13} /> {user.phone || "Add phone number"}</span>
                <span><Icon name="mapPin" size={13} /> {user.city || "Ahmedabad"}, Gujarat</span>
                <span><Icon name="calendar" size={13} /> Joined {user.joined || "2025"}</span>
              </div>
            </div>
          </div>

          <div className="ahp-hc-actions">
            <button className="ahp-btn secondary" onClick={openEditModal}>
              <Icon name="settings" size={14} /> Edit Profile
            </button>
            <button className="ahp-btn primary" onClick={() => navigate("sell")}>
              <Icon name="plus" size={14} /> List a Car
            </button>
            <button className="ahp-btn danger-ghost" onClick={logout}>
              <Icon name="logout" size={14} /> Sign Out
            </button>
          </div>
        </section>

        {/* INTERACTIVE KPI SUMMARY GRID */}
        <section className="ahp-kpi-grid">
          <button
            className={`ahp-kpi-card ${activeTab === "reservations" ? "active" : ""}`}
            onClick={() => setActiveTab("reservations")}
          >
            <div className="ahp-kpi-icon blue"><Icon name="shield" size={18} /></div>
            <div className="ahp-kpi-text">
              <strong>{reservations.length}</strong>
              <span>₹999 Token Holds</span>
            </div>
          </button>

          <button
            className={`ahp-kpi-card ${activeTab === "bookings" ? "active" : ""}`}
            onClick={() => setActiveTab("bookings")}
          >
            <div className="ahp-kpi-icon teal"><Icon name="calendar" size={18} /></div>
            <div className="ahp-kpi-text">
              <strong>{bookings.length}</strong>
              <span>Test Drives</span>
            </div>
          </button>

          <button
            className={`ahp-kpi-card ${activeTab === "listings" ? "active" : ""}`}
            onClick={() => setActiveTab("listings")}
          >
            <div className="ahp-kpi-icon indigo"><Icon name="car" size={18} /></div>
            <div className="ahp-kpi-text">
              <strong>{myListings.length}</strong>
              <span>My Listed Cars</span>
            </div>
          </button>

          <button
            className={`ahp-kpi-card ${activeTab === "wishlist" ? "active" : ""}`}
            onClick={() => setActiveTab("wishlist")}
          >
            <div className="ahp-kpi-icon rose"><Icon name="heartFill" size={18} /></div>
            <div className="ahp-kpi-text">
              <strong>{wishlist.length}</strong>
              <span>Saved Cars</span>
            </div>
          </button>

          <button
            className={`ahp-kpi-card ${activeTab === "loans" ? "active" : ""}`}
            onClick={() => setActiveTab("loans")}
          >
            <div className="ahp-kpi-icon amber"><Icon name="trending" size={18} /></div>
            <div className="ahp-kpi-text">
              <strong>{loanApplications.length}</strong>
              <span>Loan Applications</span>
            </div>
          </button>
        </section>

        {/* TAB NAVIGATION */}
        <div className="ahp-tabs-bar">
          <button className={`ahp-tab ${activeTab === "reservations" ? "active" : ""}`} onClick={() => setActiveTab("reservations")}>
            Reservations ({reservations.length})
          </button>
          <button className={`ahp-tab ${activeTab === "bookings" ? "active" : ""}`} onClick={() => setActiveTab("bookings")}>
            Test Drives ({bookings.length})
          </button>
          <button className={`ahp-tab ${activeTab === "listings" ? "active" : ""}`} onClick={() => setActiveTab("listings")}>
            My Listed Cars ({myListings.length})
          </button>
          <button className={`ahp-tab ${activeTab === "wishlist" ? "active" : ""}`} onClick={() => setActiveTab("wishlist")}>
            Saved Cars ({wishlist.length})
          </button>
          <button className={`ahp-tab ${activeTab === "loans" ? "active" : ""}`} onClick={() => setActiveTab("loans")}>
            Loan Applications ({loanApplications.length})
          </button>
        </div>

        {/* TAB CONTENT */}
        <section className="ahp-tab-body">
          {/* TAB 1: RESERVATIONS */}
          {activeTab === "reservations" && (
            reservations.length === 0 ? (
              <div className="ahp-empty">
                <div className="ahp-empty-icon"><Icon name="shield" size={26} /></div>
                <h3>No active car reservations</h3>
                <p>Lock any verified car exclusively for 48 hours with a 100% refundable ₹999 token hold.</p>
                <button className="ahp-btn primary" onClick={() => navigate("browse")}>Explore Verified Cars →</button>
              </div>
            ) : (
              <div className="ahp-cards-stack">
                {reservations.map(res => {
                  const isCancelled = res.status?.toLowerCase().includes("cancelled");
                  return (
                    <div key={res.id} className={`ahp-item-card ${isCancelled ? "muted" : ""}`}>
                      <img src={res.carImage} alt={res.carName} className="ahp-item-img" />
                      <div className="ahp-item-info">
                        <div className="ahp-item-top">
                          <span className="ahp-ref-tag">Ref #{res.id}</span>
                          <span className={`ahp-status-pill ${isCancelled ? "red" : "green"}`}>
                            {res.status}
                          </span>
                        </div>
                        <h3>{res.carName}</h3>
                        <p className="ahp-price-sub">{formatPrice(res.price)} · Token Paid: <strong>₹{res.tokenAmount}</strong></p>
                        <div className="ahp-item-meta">
                          <span><Icon name="user" size={12} /> {res.buyerName}</span>
                          <span><Icon name="shield" size={12} /> {res.paymentMethod}</span>
                          <span><Icon name="calendar" size={12} /> {isCancelled ? `Refunded ${res.refundedAt}` : `Valid till ${res.validTill}`}</span>
                        </div>
                      </div>
                      <div className="ahp-item-actions">
                        <button className="ahp-btn secondary sm" onClick={() => openCarDetail(res.carId)}>
                          View Car Details
                        </button>
                        {!isCancelled && (
                          <button className="ahp-btn danger-ghost sm" onClick={() => cancelReservation(res.id)}>
                            Cancel & Instant Refund
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}

          {/* TAB 2: TEST DRIVES */}
          {activeTab === "bookings" && (
            bookings.length === 0 ? (
              <div className="ahp-empty">
                <div className="ahp-empty-icon"><Icon name="calendar" size={26} /></div>
                <h3>No test drives scheduled</h3>
                <p>Book a free doorstep test drive anywhere in Ahmedabad, Surat, Vadodara, or Rajkot.</p>
                <button className="ahp-btn primary" onClick={() => navigate("browse")}>Find a Car to Drive →</button>
              </div>
            ) : (
              <div className="ahp-cards-stack">
                {bookings.map(b => {
                  const isCancelled = b.status === "Cancelled";
                  return (
                    <div key={b.id} className={`ahp-item-card ${isCancelled ? "muted" : ""}`}>
                      <img src={b.carImage} alt={b.carName} className="ahp-item-img" />
                      <div className="ahp-item-info">
                        <div className="ahp-item-top">
                          <span className="ahp-ref-tag">Booking #{b.id}</span>
                          <span className={`ahp-status-pill ${isCancelled ? "red" : b.status === "Rescheduled" ? "amber" : "green"}`}>
                            {b.status}
                          </span>
                        </div>
                        <h3>{b.carName}</h3>
                        <p className="ahp-price-sub">{b.deliveryType} · {b.location} Hub</p>
                        <div className="ahp-item-meta">
                          <span><Icon name="calendar" size={12} /> {b.date} at {b.time}</span>
                          <span><Icon name="phone" size={12} /> {b.sellerPhone}</span>
                          <span><Icon name="user" size={12} /> {b.customerName}</span>
                        </div>

                        {rescheduleId === b.id && (
                          <div className="ahp-reschedule-bar">
                            <input
                              type="date"
                              value={rescheduleForm.date}
                              min={new Date().toISOString().split("T")[0]}
                              onChange={e => setRescheduleForm(f => ({ ...f, date: e.target.value }))}
                            />
                            <select
                              value={rescheduleForm.time}
                              onChange={e => setRescheduleForm(f => ({ ...f, time: e.target.value }))}
                            >
                              {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                            <button className="ahp-btn primary sm" onClick={() => submitReschedule(b.id)}>Save</button>
                            <button className="ahp-btn secondary sm" onClick={() => setRescheduleId(null)}>Cancel</button>
                            {rescheduleErr && <span className="ahp-inline-err">{rescheduleErr}</span>}
                          </div>
                        )}
                      </div>
                      <div className="ahp-item-actions">
                        <button className="ahp-btn secondary sm" onClick={() => openCarDetail(b.carId)}>
                          View Car
                        </button>
                        {!isCancelled && (
                          <>
                            <button className="ahp-btn secondary sm" onClick={() => startReschedule(b)}>
                              Reschedule
                            </button>
                            <button className="ahp-btn danger-ghost sm" onClick={() => cancelBooking(b.id)}>
                              Cancel Booking
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}

          {/* TAB 3: MY LISTED CARS */}
          {activeTab === "listings" && (
            myListings.length === 0 ? (
              <div className="ahp-empty">
                <div className="ahp-empty-icon"><Icon name="car" size={26} /></div>
                <h3>You haven't listed any cars yet</h3>
                <p>Sell directly to 8,400+ verified Gujarat buyers with zero dealer commission.</p>
                <button className="ahp-btn primary" onClick={() => navigate("sell")}>List Your Car Free →</button>
              </div>
            ) : (
              <div className="ahp-cards-stack">
                {myListings.map(car => {
                  const status = car.status || "Active";
                  const isPaused = status === "Paused";
                  const isSold = status === "Sold";
                  return (
                    <div key={car.id} className={`ahp-item-card ${isPaused || isSold ? "muted" : ""}`}>
                      <img src={car.image} alt={car.model} className="ahp-item-img" />
                      <div className="ahp-item-info">
                        <div className="ahp-item-top">
                          <span className="ahp-brand-inline">
                            <BrandMark name={car.make} size={15} />
                            <strong>{car.make}</strong>
                          </span>
                          <span className={`ahp-status-pill ${isSold ? "indigo" : isPaused ? "amber" : "green"}`}>
                            {status}
                          </span>
                        </div>
                        <h3>{car.year} {car.make} {car.model}</h3>
                        <p className="ahp-price-sub">{formatPrice(car.price)} · {car.location} · 140-Pt Score: {car.inspectionScore || 94}/100</p>
                        <div className="ahp-item-meta">
                          <span><Icon name="speedometer" size={12} /> {car.km?.toLocaleString("en-IN")} km</span>
                          <span><Icon name="fuel" size={12} /> {car.fuel}</span>
                          <span><Icon name="gear" size={12} /> {car.transmission}</span>
                        </div>
                      </div>
                      <div className="ahp-item-actions">
                        <button className="ahp-btn secondary sm" onClick={() => navigate("detail", car)}>
                          View Live
                        </button>
                        <button
                          className="ahp-btn secondary sm"
                          onClick={() => toggleListingStatus(car.id, isPaused ? "Active" : "Paused")}
                        >
                          {isPaused ? "Resume Listing" : "Pause"}
                        </button>
                        <button
                          className="ahp-btn secondary sm"
                          onClick={() => toggleListingStatus(car.id, isSold ? "Active" : "Sold")}
                        >
                          {isSold ? "Relist Active" : "Mark Sold"}
                        </button>
                        {confirmDeleteId === car.id ? (
                          <button
                            className="ahp-btn danger-solid sm"
                            onClick={() => { deleteListing(car.id); setConfirmDeleteId(null); }}
                          >
                            Confirm Delete
                          </button>
                        ) : (
                          <button
                            className="ahp-btn danger-ghost sm"
                            onClick={() => setConfirmDeleteId(car.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}

          {/* TAB 4: SAVED CARS */}
          {activeTab === "wishlist" && (
            wishlist.length === 0 ? (
              <div className="ahp-empty">
                <div className="ahp-empty-icon"><Icon name="heart" size={26} /></div>
                <h3>Your saved garage is empty</h3>
                <p>Tap the heart icon on any car card to shortlist and compare options later.</p>
                <button className="ahp-btn primary" onClick={() => navigate("browse")}>Browse Verified Inventory →</button>
              </div>
            ) : (
              <div className="ahp-wishlist-grid">
                {wishlist.map(car => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            )
          )}

          {/* TAB 5: LOAN APPLICATIONS */}
          {activeTab === "loans" && (
            loanApplications.length === 0 ? (
              <div className="ahp-empty">
                <div className="ahp-empty-icon"><Icon name="trending" size={26} /></div>
                <h3>No car loan applications yet</h3>
                <p>Use the interactive EMI calculator on any vehicle page to request instant bank pre-approval.</p>
                <button className="ahp-btn primary" onClick={() => navigate("browse")}>Calculate EMI on Cars →</button>
              </div>
            ) : (
              <div className="ahp-cards-stack">
                {loanApplications.map(loan => (
                  <div key={loan.id} className="ahp-item-card">
                    <img src={loan.carImage} alt={loan.carName} className="ahp-item-img" />
                    <div className="ahp-item-info">
                      <div className="ahp-item-top">
                        <span className="ahp-ref-tag">App #{loan.id}</span>
                        <span className="ahp-status-pill green">{loan.status}</span>
                      </div>
                      <h3>{loan.carName}</h3>
                      <p className="ahp-price-sub">
                        Loan: <strong>₹{loan.principal.toLocaleString("en-IN")}</strong> · EMI: <strong>₹{loan.emi.toLocaleString("en-IN")}/mo</strong> ({loan.tenureYears} yrs @ {loan.interestRate}%)
                      </p>
                      <div className="ahp-item-meta">
                        <span><Icon name="shield" size={12} /> {loan.bankPartner}</span>
                        <span><Icon name="calendar" size={12} /> Applied {loan.appliedAt}</span>
                      </div>
                    </div>
                    <div className="ahp-item-actions">
                      <button className="ahp-btn secondary sm" onClick={() => openCarDetail(loan.carId)}>
                        View Car Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </section>
      </div>

      {/* EDIT PROFILE MODAL */}
      {editOpen && (
        <div className="ahp-modal-overlay" onClick={() => setEditOpen(false)}>
          <div className="ahp-modal-card" onClick={e => e.stopPropagation()}>
            <div className="ahp-modal-head">
              <h3>Edit Account Profile</h3>
              <button className="ahp-modal-close" onClick={() => setEditOpen(false)}>
                <Icon name="x" size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="ahp-modal-form" noValidate>
              <div className={`ahp-mfield ${profileErrors.name ? "has-error" : ""}`}>
                <label>Full Name *</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={e => {
                    setProfileForm(f => ({ ...f, name: e.target.value }));
                    setProfileErrors(er => ({ ...er, name: "" }));
                  }}
                  placeholder="Enter your full name"
                />
                {profileErrors.name && <span className="ahp-inline-err">{profileErrors.name}</span>}
              </div>

              <div className="ahp-mfield-row">
                <div className={`ahp-mfield ${profileErrors.phone ? "has-error" : ""}`}>
                  <label>Mobile Number</label>
                  <input
                    type="tel"
                    value={profileForm.phone}
                    onChange={e => {
                      setProfileForm(f => ({ ...f, phone: e.target.value }));
                      setProfileErrors(er => ({ ...er, phone: "" }));
                    }}
                    placeholder="98765 43210"
                  />
                  {profileErrors.phone && <span className="ahp-inline-err">{profileErrors.phone}</span>}
                </div>

                <div className="ahp-mfield">
                  <label>Gujarat Hub City</label>
                  <select
                    value={profileForm.city}
                    onChange={e => setProfileForm(f => ({ ...f, city: e.target.value }))}
                  >
                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="ahp-mfield">
                <label>Account Preference</label>
                <select
                  value={profileForm.role}
                  onChange={e => setProfileForm(f => ({ ...f, role: e.target.value }))}
                >
                  <option value="Verified Buyer & Seller">Verified Buyer & Seller</option>
                  <option value="Car Buyer">Car Buyer</option>
                  <option value="Direct Car Owner">Direct Car Owner</option>
                  <option value="Partner Dealer">Partner Dealer</option>
                </select>
              </div>

              <div className="ahp-mfield">
                <label>Short Bio (Shown on Profile)</label>
                <textarea
                  rows="2"
                  value={profileForm.bio}
                  onChange={e => setProfileForm(f => ({ ...f, bio: e.target.value }))}
                  placeholder="Looking for certified cars or selling directly in Gujarat..."
                />
              </div>

              <div className="ahp-modal-actions">
                <button type="button" className="ahp-btn secondary" onClick={() => setEditOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="ahp-btn primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
