// Shared validation utilities tailored for CarExchange Gujarat

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((email || "").trim());
}

export function isValidIndianPhone(phone) {
  const digits = (phone || "").replace(/[\s\-()]/g, "").replace(/^\+?91/, "");
  return /^[6-9]\d{9}$/.test(digits);
}

export function isValidName(name) {
  const clean = (name || "").trim();
  return clean.length >= 2 && /^[a-zA-Z\s.'-]+$/.test(clean);
}

export function isValidRtoPlate(plate) {
  const clean = (plate || "").trim().toUpperCase();
  return /^[A-Z]{2}[-\s]?\d{1,2}[-\s]?[A-Z]{1,3}[-\s]?\d{4}$/.test(clean);
}

export function isFutureOrTodayDate(dateStr) {
  if (!dateStr) return false;
  const selected = new Date(dateStr + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return !isNaN(selected.getTime()) && selected >= today;
}

export function isValidImageSource(url) {
  const clean = (url || "").trim();
  if (!clean) return false;
  return clean.startsWith("/") || /^https?:\/\/.+\..+/i.test(clean);
}
