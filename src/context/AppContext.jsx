import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { CARS as INITIAL_CARS } from "../data/cars";

const AppContext = createContext(null);

export function formatNameFromEmail(email) {
  const local = (email || "").split("@")[0] || "Member";
  const parts = local
    .replace(/[0-9]+/g, " ")
    .split(/[._\-\s]+/)
    .filter(Boolean);
  if (parts.length === 0) return "CarExchange Member";
  return parts
    .map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
    .join(" ");
}

export function getInitials(name) {
  const parts = (name || "U").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function AppProvider({ children }) {
  // Registered User Accounts Directory (persisted locally)
  const [accounts, setAccounts] = useState(() => {
    try {
      const saved = localStorage.getItem("ce_accounts");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Active User Session (persisted)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("ce_user");
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      if (parsed && parsed.name === "Arjun Patel" && parsed.email && parsed.email !== "arjun.patel@carexchange.in") {
        parsed.name = formatNameFromEmail(parsed.email);
      }
      return parsed;
    } catch {
      return null;
    }
  });

  // Page routing: If not logged in, present Sign In gateway on open; if logged in, open Home
  const [page, setPage] = useState(() => {
    try {
      const savedUser = localStorage.getItem("ce_user");
      const hash = window.location.hash.replace("#", "");
      if (savedUser) {
        return hash || "home";
      }
      return hash === "register" ? "register" : "signin";
    } catch {
      return "signin";
    }
  });

  const [prevPage, setPrevPage] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);
  const [compareCars, setCompareCars] = useState([]);
  const [selectedCity, setSelectedCity] = useState("Ahmedabad");

  // Marketplace Listings: Always refresh stock inventory while keeping user-added cars
  const [cars, setCars] = useState(() => {
    try {
      ["ce_marketplace_cars", "ce_marketplace_cars_v2", "ce_marketplace_cars_v3", "ce_marketplace_cars_v4", "ce_marketplace_cars_v5", "ce_marketplace_cars_v6"].forEach(k => {
        try { localStorage.removeItem(k); } catch { /* ignore */ }
      });

      const saved = localStorage.getItem("ce_marketplace_cars_v7");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const userCars = parsed.filter(c => c.id > 100);
          return [...INITIAL_CARS, ...userCars];
        }
      }
    } catch (e) {
      console.error("Storage load error:", e);
    }
    return INITIAL_CARS;
  });

  // Saved Wishlist (persisted)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("ce_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Test Drive Bookings (persisted)
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem("ce_bookings");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Vehicle Reservations (Refundable ₹999 token hold)
  const [reservations, setReservations] = useState(() => {
    try {
      const saved = localStorage.getItem("ce_reservations");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Loan Pre-Approval Applications (persisted)
  const [loanApplications, setLoanApplications] = useState(() => {
    try {
      const saved = localStorage.getItem("ce_loans");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Quick Search filters transferred across pages
  const [browseFilters, setBrowseFilters] = useState({
    search: "",
    type: "All",
    make: "All",
    budget: "All",
    location: "All"
  });

  // Toast notifications
  const [toast, setToast] = useState({ msg: "", show: false, type: "default" });
  const toastTimer = useRef(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("ce_accounts", JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem("ce_marketplace_cars_v7", JSON.stringify(cars));
  }, [cars]);

  useEffect(() => {
    if (user) localStorage.setItem("ce_user", JSON.stringify(user));
    else localStorage.removeItem("ce_user");
  }, [user]);

  useEffect(() => {
    localStorage.setItem("ce_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("ce_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("ce_reservations", JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem("ce_loans", JSON.stringify(loanApplications));
  }, [loanApplications]);

  // Browser History synchronization
  useEffect(() => {
    const handlePopState = (e) => {
      const target = e.state?.page || window.location.hash.replace("#", "") || (user ? "home" : "signin");
      if (!user && target !== "signin" && target !== "register") {
        setPage("signin");
        return;
      }
      setPage(target);
      if (e.state?.carId) {
        const match = cars.find(c => c.id === e.state.carId);
        if (match) setSelectedCar(match);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [cars, user]);

  const isDemo = Boolean(user?.isDemo);

  const showToast = useCallback((msg, type = "default") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, show: true, type });
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 3200);
  }, []);

  const navigate = useCallback((to, data = null) => {
    // Require Sign In or Demo Mode before leaving auth pages
    if (!user && to !== "signin" && to !== "register") {
      showToast("Please sign in or enter Demo Mode first", "warn");
      setPage("signin");
      return;
    }

    setPrevPage(page);
    if (to === "detail" && data) {
      setSelectedCar(data);
    }
    setPage(to);

    try {
      const stateObj = { page: to, carId: data?.id || (to === "detail" ? selectedCar?.id : null) };
      window.history.pushState(stateObj, "", `#${to}`);
    } catch {
      // ignore in restricted history environments
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, selectedCar, user, showToast]);

  const goBack = useCallback(() => {
    if (window.history.length > 1 && window.location.hash) {
      window.history.back();
    } else if (prevPage && prevPage !== page) {
      navigate(prevPage);
    } else {
      navigate(user ? "home" : "signin");
    }
  }, [prevPage, page, navigate, user]);

  const toggleWishlist = useCallback((e, car) => {
    if (e && e.stopPropagation) e.stopPropagation();
    if (!user) {
      showToast("Please sign in to save cars", "warn");
      navigate("signin");
      return;
    }
    if (user.isDemo) {
      showToast("Demo Mode is view-only. Sign in with a real account to save cars.", "warn");
      return;
    }
    setWishlist(w => {
      const has = w.find(c => c.id === car.id);
      if (has) {
        showToast("Removed from your saved cars", "default");
        return w.filter(c => c.id !== car.id);
      }
      showToast(`Saved ${car.make} ${car.model} to wishlist`, "success");
      return [...w, car];
    });
  }, [user, showToast, navigate]);

  const toggleCompare = useCallback((car) => {
    setCompareCars(prev => {
      if (prev.find(c => c.id === car.id)) {
        showToast("Removed from comparison", "default");
        return prev.filter(c => c.id !== car.id);
      }
      if (prev.length >= 3) {
        showToast("Comparison limit reached (max 3 cars)", "warn");
        return prev;
      }
      showToast(`Added ${car.make} ${car.model} to compare`, "success");
      return [...prev, car];
    });
  }, [showToast]);

  const addListing = useCallback((newCar) => {
    if (user?.isDemo) {
      showToast("Demo Mode is view-only. Create an account to list a car.", "warn");
      return null;
    }
    const fullCar = {
      id: Date.now(),
      badge: "Verified Listing",
      verified: true,
      inspectionScore: 94,
      posted: "Just now",
      status: "Active",
      rating: 5.0,
      reviews: 0,
      ownerEmail: user?.email?.toLowerCase() || null,
      seller: user?.name ? `${user.name} (Direct Seller)` : "Verified Individual",
      sellerType: "Direct Owner",
      phone: user?.phone || "+91 98980 12345",
      image: newCar.image || "/images/cars/creta.jpg",
      gallery: [newCar.image || "/images/cars/creta.jpg"],
      ...newCar
    };
    setCars(prev => [fullCar, ...prev]);
    showToast("Listing verified and published to live marketplace!", "success");
    return fullCar;
  }, [user, showToast]);

  const toggleListingStatus = useCallback((carId, nextStatus) => {
    setCars(prev => prev.map(car => {
      if (car.id !== carId) return car;
      const resolved = nextStatus || (car.status === "Paused" ? "Active" : "Paused");
      return { ...car, status: resolved };
    }));
    showToast(`Listing updated to ${nextStatus || "updated status"}`, "success");
  }, [showToast]);

  const deleteListing = useCallback((carId) => {
    setCars(prev => prev.filter(c => c.id !== carId));
    setWishlist(prev => prev.filter(c => c.id !== carId));
    setCompareCars(prev => prev.filter(c => c.id !== carId));
    showToast("Listing removed from marketplace", "default");
  }, [showToast]);

  const bookTestDrive = useCallback((car, details) => {
    if (user?.isDemo) {
      showToast("Demo Mode is view-only. Sign in with a real account to book test drives.", "warn");
      return null;
    }
    const newBooking = {
      id: "TD-" + Date.now().toString().slice(-6),
      carId: car.id,
      carName: `${car.year} ${car.make} ${car.model}`,
      carImage: car.image,
      sellerPhone: car.phone,
      location: car.location,
      date: details.date,
      time: details.time,
      deliveryType: details.deliveryType || "Doorstep Delivery",
      customerName: details.name || user?.name || "Guest Buyer",
      phone: details.phone || user?.phone || "+91 98000 00000",
      status: "Confirmed",
      bookedAt: new Date().toLocaleDateString("en-IN")
    };
    setBookings(prev => [newBooking, ...prev]);
    showToast(`Test drive scheduled: ${details.date} at ${details.time}`, "success");
    return newBooking;
  }, [user, showToast]);

  const cancelBooking = useCallback((bookingId) => {
    setBookings(prev => prev.map(b =>
      b.id === bookingId
        ? { ...b, status: "Cancelled", cancelledAt: new Date().toLocaleDateString("en-IN") }
        : b
    ));
    showToast(`Test drive #${bookingId} cancelled`, "default");
  }, [showToast]);

  const rescheduleBooking = useCallback((bookingId, date, time) => {
    setBookings(prev => prev.map(b =>
      b.id === bookingId
        ? { ...b, date, time, status: "Rescheduled" }
        : b
    ));
    showToast(`Test drive rescheduled to ${date} at ${time}`, "success");
  }, [showToast]);

  const reserveCar = useCallback((car, reservationDetails) => {
    if (user?.isDemo) {
      showToast("Demo Mode is view-only. Sign in with a real account to reserve a vehicle.", "warn");
      return null;
    }
    const refCode = "RES-" + Math.floor(100000 + Math.random() * 900000);
    const newReservation = {
      id: refCode,
      carId: car.id,
      carName: `${car.year} ${car.make} ${car.model}`,
      carImage: car.image,
      price: car.price,
      tokenAmount: 999,
      buyerName: reservationDetails.name || user?.name || "Customer",
      buyerPhone: reservationDetails.phone || user?.phone || "+91 98000 00000",
      paymentMethod: reservationDetails.paymentMethod || "UPI / Instant NetBanking",
      status: "Active Hold (48 Hours)",
      guarantee: "100% Refundable Guarantee",
      validTill: new Date(Date.now() + 48 * 3600 * 1000).toLocaleString("en-IN"),
      reservedAt: new Date().toLocaleString("en-IN")
    };
    setReservations(prev => [newReservation, ...prev]);
    showToast(`Vehicle reserved! Token Ref #${refCode} (100% Refundable)`, "success");
    return newReservation;
  }, [user, showToast]);

  const cancelReservation = useCallback((reservationId) => {
    setReservations(prev => prev.map(r =>
      r.id === reservationId
        ? {
            ...r,
            status: "Cancelled · ₹999 Refund Initiated",
            refundedAt: new Date().toLocaleString("en-IN")
          }
        : r
    ));
    showToast(`₹999 refund initiated for #${reservationId}. Credited in 15 mins.`, "success");
  }, [showToast]);

  const applyForLoan = useCallback((car, loanDetails) => {
    if (user?.isDemo) {
      showToast("Demo Mode is view-only. Sign in with a real account to apply for car loans.", "warn");
      return null;
    }
    const appId = "LOAN-" + Date.now().toString().slice(-6);
    const newLoan = {
      id: appId,
      carId: car.id,
      carName: `${car.year} ${car.make} ${car.model}`,
      carImage: car.image,
      carPrice: car.price,
      principal: Math.round(loanDetails.principal),
      emi: Math.round(loanDetails.emi),
      tenureYears: loanDetails.tenureYears,
      interestRate: loanDetails.interestRate,
      applicantName: user?.name || "Buyer",
      applicantPhone: user?.phone || "+91 98000 00000",
      bankPartner: "HDFC / ICICI Auto Finance",
      status: "Pre-Approved Eligible",
      appliedAt: new Date().toLocaleDateString("en-IN")
    };
    setLoanApplications(prev => [newLoan, ...prev]);
    showToast(`Loan application #${appId} submitted for pre-approval!`, "success");
    return newLoan;
  }, [user, showToast]);

  const registerAccount = useCallback((data) => {
    const cleanEmail = (data.email || "").trim().toLowerCase();
    const existing = accounts.find(a => a.email === cleanEmail);
    if (existing) {
      return { ok: false, error: "An account with this email already exists. Please sign in instead." };
    }
    const cleanPhone = data.phone.startsWith("+91") ? data.phone : `+91 ${data.phone.replace(/^\+?91\s*/, "")}`;
    const joinedStr = new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    const newAccount = {
      name: data.name.trim(),
      email: cleanEmail,
      phone: cleanPhone,
      city: data.city || "Ahmedabad",
      password: data.password,
      joined: joinedStr,
      role: "Verified Buyer & Seller",
      bio: `CarExchange member in ${data.city || "Ahmedabad"}, Gujarat.`
    };
    setAccounts(prev => [...prev, newAccount]);
    const { password: _pw, ...publicUser } = newAccount;
    setUser(publicUser);
    return { ok: true, user: publicUser };
  }, [accounts]);

  const signInWithEmail = useCallback(({ email, password, fullName }) => {
    const cleanEmail = (email || "").trim().toLowerCase();
    const existing = accounts.find(a => a.email === cleanEmail);

    if (existing) {
      if (existing.password && password !== existing.password) {
        return { ok: false, error: "Incorrect password. Please check your password and try again." };
      }
      const { password: _pw, ...publicUser } = existing;
      const updatedUser = fullName && fullName.trim()
        ? { ...publicUser, name: fullName.trim() }
        : publicUser;
      if (fullName && fullName.trim() && fullName.trim() !== existing.name) {
        setAccounts(prev => prev.map(a => a.email === cleanEmail ? { ...a, name: fullName.trim() } : a));
      }
      setUser(updatedUser);
      return { ok: true, user: updatedUser };
    }

    // First-time sign-in with an email not yet in local directory: derive real name or use provided name
    const resolvedName = (fullName || "").trim() || formatNameFromEmail(cleanEmail);
    const joinedStr = new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    const createdAccount = {
      name: resolvedName,
      email: cleanEmail,
      phone: "",
      city: selectedCity || "Ahmedabad",
      password,
      joined: joinedStr,
      role: "Verified Buyer & Seller",
      bio: `CarExchange member in ${selectedCity || "Ahmedabad"}, Gujarat.`
    };
    setAccounts(prev => [...prev, createdAccount]);
    const { password: _pw, ...publicUser } = createdAccount;
    setUser(publicUser);
    return { ok: true, user: publicUser };
  }, [accounts, selectedCity]);

  const updateUserProfile = useCallback((updates) => {
    if (!user) return;
    const cleanPhone = updates.phone
      ? (updates.phone.startsWith("+91") ? updates.phone : `+91 ${updates.phone.replace(/^\+?91\s*/, "")}`)
      : user.phone;

    const updatedUser = {
      ...user,
      ...updates,
      name: (updates.name || user.name).trim(),
      phone: cleanPhone,
      city: updates.city || user.city
    };

    setUser(updatedUser);

    const emailKey = updatedUser.email?.toLowerCase();
    if (emailKey) {
      setAccounts(prev => prev.map(a =>
        a.email === emailKey
          ? { ...a, name: updatedUser.name, phone: updatedUser.phone, city: updatedUser.city, role: updatedUser.role, bio: updatedUser.bio }
          : a
      ));
      setCars(prev => prev.map(c =>
        c.ownerEmail === emailKey
          ? { ...c, seller: `${updatedUser.name} (Direct Seller)`, phone: updatedUser.phone || c.phone, location: updatedUser.city || c.location }
          : c
      ));
    }

    showToast("Profile updated successfully", "success");
    return updatedUser;
  }, [user, showToast]);

  const login = useCallback((userData) => {
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    showToast("Signed out successfully", "default");
    navigate("signin");
  }, [navigate, showToast]);

  const exitDemoToAuth = useCallback((authPage = "register") => {
    setUser(null);
    navigate(authPage);
  }, [navigate]);

  return (
    <AppContext.Provider
      value={{
        page,
        navigate,
        goBack,
        selectedCar,
        setSelectedCar,
        cars,
        addListing,
        toggleListingStatus,
        deleteListing,
        user,
        isDemo,
        accounts,
        registerAccount,
        signInWithEmail,
        updateUserProfile,
        login,
        logout,
        exitDemoToAuth,
        wishlist,
        toggleWishlist,
        compareCars,
        toggleCompare,
        setCompareCars,
        bookings,
        bookTestDrive,
        cancelBooking,
        rescheduleBooking,
        reservations,
        reserveCar,
        cancelReservation,
        loanApplications,
        applyForLoan,
        selectedCity,
        setSelectedCity,
        browseFilters,
        setBrowseFilters,
        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
