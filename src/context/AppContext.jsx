import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { CARS as INITIAL_CARS } from "../data/cars";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // User Authentication (persisted)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("ce_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Page routing: If not logged in, ask to sign in / login on open; if logged in, go to home!
  const [page, setPage] = useState(() => {
    try {
      const savedUser = localStorage.getItem("ce_user");
      const hash = window.location.hash.replace("#", "");
      if (savedUser) {
        return hash || "home";
      }
      // Not authenticated on initial visit -> present login / sign in gateway
      return hash === "register" ? "register" : "signin";
    } catch {
      return "signin";
    }
  });

  const [prevPage, setPrevPage] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);
  const [compareCars, setCompareCars] = useState([]);
  const [selectedCity, setSelectedCity] = useState("Ahmedabad");

  // Marketplace Listings: Always ensure fresh INITIAL_CARS with local authentic images
  const [cars, setCars] = useState(() => {
    try {
      // Clear legacy storage keys that had old Unsplash images
      ["ce_marketplace_cars", "ce_marketplace_cars_v2", "ce_marketplace_cars_v3", "ce_marketplace_cars_v4", "ce_marketplace_cars_v5"].forEach(k => {
        try { localStorage.removeItem(k); } catch (e) { /* ignore */ }
      });

      const saved = localStorage.getItem("ce_marketplace_cars_v6");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Keep user-added custom cars (id > 100) while strictly using fresh INITIAL_CARS for stock inventory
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
    localStorage.setItem("ce_marketplace_cars_v6", JSON.stringify(cars));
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

  // Browser History synchronization (enables physical/browser Back button and native forward)
  useEffect(() => {
    const handlePopState = (e) => {
      if (e.state && e.state.page) {
        setPage(e.state.page);
        if (e.state.carId) {
          const match = cars.find(c => c.id === e.state.carId);
          if (match) setSelectedCar(match);
        }
      } else {
        const hash = window.location.hash.replace("#", "");
        if (hash) setPage(hash);
        else setPage(user ? "home" : "signin");
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [cars, user]);

  const showToast = useCallback((msg, type = "default") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, show: true, type });
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 3200);
  }, []);

  const navigate = useCallback((to, data = null) => {
    setPrevPage(page);
    if (to === "detail" && data) {
      setSelectedCar(data);
    }
    setPage(to);

    try {
      const stateObj = { page: to, carId: data?.id || (to === "detail" ? selectedCar?.id : null) };
      window.history.pushState(stateObj, "", `#${to}`);
    } catch {
      // ignore in environments with restricted history
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, selectedCar]);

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
      showToast("Please sign in or use Demo Mode to save cars", "warn");
      navigate("signin");
      return;
    }
    setWishlist(w => {
      const has = w.find(c => c.id === car.id);
      if (has) {
        showToast("Removed from your saved cars", "default");
        return w.filter(c => c.id !== car.id);
      }
      showToast(`Saved ${car.make} ${car.model} to wishlist! ❤️`, "success");
      return [...w, car];
    });
  }, [user, showToast, navigate]);

  const toggleCompare = useCallback((car) => {
    setCompareCars(prev => {
      if (prev.find(c => c.id === car.id)) {
        showToast(`Removed from comparison`, "default");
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
    const fullCar = {
      id: Date.now(),
      badge: "Verified Listing",
      verified: true,
      inspectionScore: 94,
      posted: "Just now",
      rating: 5.0,
      reviews: 0,
      seller: user?.name ? `${user.name} (Direct Seller)` : "Verified Individual",
      sellerType: "Direct Owner",
      phone: user?.phone || "+91 98980 12345",
      image: newCar.image || "/images/cars/creta.jpg",
      gallery: [newCar.image || "/images/cars/creta.jpg"],
      ...newCar
    };
    setCars(prev => [fullCar, ...prev]);
    showToast("🎉 Listing verified and published to live marketplace!", "success");
    return fullCar;
  }, [user, showToast]);

  const bookTestDrive = useCallback((car, details) => {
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
    showToast(`Test drive scheduled: ${details.date} at ${details.time}!`, "success");
    return newBooking;
  }, [user, showToast]);

  const reserveCar = useCallback((car, reservationDetails) => {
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

  const login = useCallback((userData) => {
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    showToast("Signed out successfully", "default");
    navigate("signin");
  }, [navigate, showToast]);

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
        user,
        login,
        logout,
        wishlist,
        toggleWishlist,
        compareCars,
        toggleCompare,
        setCompareCars,
        bookings,
        bookTestDrive,
        reservations,
        reserveCar,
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
