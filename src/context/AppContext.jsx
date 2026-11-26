import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { CARS as INITIAL_CARS } from "../data/cars";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Page routing
  const [page, setPage] = useState("home"); // Default to home page for genuine marketplace experience
  const [prevPage, setPrevPage] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);
  const [compareCars, setCompareCars] = useState([]);

  // Marketplace Listings (persisted in localStorage)
  const [cars, setCars] = useState(() => {
    try {
      const saved = localStorage.getItem("ce_marketplace_cars");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_CARS;
  });

  // User Authentication (persisted)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("ce_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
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
    localStorage.setItem("ce_marketplace_cars", JSON.stringify(cars));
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

  const showToast = useCallback((msg, type = "default") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, show: true, type });
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 3000);
  }, []);

  const navigate = useCallback((to, data = null) => {
    setPrevPage(page);
    if (to === "detail" && data) {
      setSelectedCar(data);
    }
    setPage(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const goBack = useCallback(() => {
    if (prevPage) {
      setPage(prevPage);
      setPrevPage(null);
    } else {
      navigate("home");
    }
  }, [prevPage, navigate]);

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
      badge: "New Listing",
      verified: true,
      inspectionScore: 92,
      posted: "Just now",
      rating: 5.0,
      reviews: 0,
      seller: user?.name ? `${user.name} (Direct Seller)` : "Verified Individual",
      sellerType: "Direct Owner",
      phone: user?.phone || "+91 98980 12345",
      ...newCar
    };
    setCars(prev => [fullCar, ...prev]);
    showToast("🎉 Listing published to live marketplace!", "success");
    return fullCar;
  }, [user, showToast]);

  const bookTestDrive = useCallback((car, details) => {
    const newBooking = {
      id: Date.now(),
      carId: car.id,
      carName: `${car.year} ${car.make} ${car.model}`,
      carImage: car.image,
      sellerPhone: car.phone,
      location: car.location,
      date: details.date,
      time: details.time,
      customerName: details.name || user?.name || "Guest Buyer",
      phone: details.phone || user?.phone || "+91 98000 00000",
      status: "Confirmed",
      bookedAt: new Date().toLocaleDateString()
    };
    setBookings(prev => [newBooking, ...prev]);
    showToast(`Test drive confirmed for ${details.date} at ${details.time}!`, "success");
    return newBooking;
  }, [user, showToast]);

  const login = useCallback((userData) => {
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    showToast("Signed out successfully", "default");
    navigate("home");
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
