// Minimalist crisp automotive brand emblems (zero external dependencies)
export default function BrandMark({ name, size = 28 }) {
  const n = (name || "").toLowerCase();

  if (n === "bmw") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="14" stroke="#0f172a" strokeWidth="2.2" fill="#ffffff" />
        <circle cx="16" cy="16" r="9.5" stroke="#0f172a" strokeWidth="1.2" />
        <path d="M16 6.5V16H6.5A9.5 9.5 0 0 1 16 6.5Z" fill="#2563eb" />
        <path d="M16 16H25.5A9.5 9.5 0 0 1 16 25.5V16Z" fill="#2563eb" />
      </svg>
    );
  }

  if (n === "mercedes") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="13.5" stroke="#334155" strokeWidth="2" />
        <path d="M16 3V16M16 16L5.5 23.5M16 16L26.5 23.5" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (n === "toyota") {
    return (
      <svg width={size} height={size} viewBox="0 0 36 26" fill="none">
        <ellipse cx="18" cy="13" rx="15.5" ry="10.5" stroke="#dc2626" strokeWidth="2" />
        <ellipse cx="18" cy="13" rx="4.5" ry="10.2" stroke="#dc2626" strokeWidth="1.8" />
        <ellipse cx="18" cy="9.5" rx="10" ry="3.8" stroke="#dc2626" strokeWidth="1.8" />
      </svg>
    );
  }

  if (n === "honda") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 28" fill="none">
        <rect x="3" y="3" width="26" height="22" rx="5" stroke="#b91c1c" strokeWidth="2" />
        <path d="M10 8V20M22 8V20M10 14H22" stroke="#b91c1c" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (n === "hyundai") {
    return (
      <svg width={size} height={size} viewBox="0 0 36 24" fill="none">
        <ellipse cx="18" cy="12" rx="15.5" ry="9.5" stroke="#1d4ed8" strokeWidth="2" />
        <path d="M11 17L15 7M21 17L25 7M13 13C15.5 11.5 20.5 11.5 23 11" stroke="#1d4ed8" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (n === "kia") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 20" fill="none">
        <path d="M4 15V5M4 10L11 5M6 9.5L11.5 15M18 5V15M24 15L29.5 5L35 15M26 12H33" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (n === "tata") {
    return (
      <svg width={size} height={size} viewBox="0 0 36 26" fill="none">
        <ellipse cx="18" cy="13" rx="15" ry="10" stroke="#0369a1" strokeWidth="2" />
        <path d="M10 10H26M18 10V20" stroke="#0369a1" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (n === "maruti") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <path d="M23 7L12 13.5L21 18.5L9 25" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  const label = name === "All" ? "★" : (name || "C").slice(0, 2).toUpperCase();
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 7,
        background: "#eef0f4",
        color: "#334155",
        fontSize: Math.max(9, Math.round(size * 0.38)),
        fontWeight: 800,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      {label}
    </span>
  );
}
