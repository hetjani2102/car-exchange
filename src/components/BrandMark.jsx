import { useState } from "react";
import { BRAND_LOGOS } from "../data/cars";

export default function BrandMark({ name, size = 28 }) {
  const [imgFailed, setImgFailed] = useState(false);
  const key = (name || "").toLowerCase().trim();
  const logoSrc = BRAND_LOGOS[key];

  if (key === "all") {
    return (
      <span
        style={{
          width: size,
          height: size,
          borderRadius: 6,
          background: "#eff6ff",
          color: "#2563eb",
          fontSize: Math.max(9, Math.round(size * 0.42)),
          fontWeight: 800,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          letterSpacing: "-0.3px"
        }}
      >
        ALL
      </span>
    );
  }

  if (logoSrc && !imgFailed) {
    const boxWidth = size > 24 ? Math.round(size * 2.2) : Math.round(size * 1.45);
    return (
      <span
        style={{
          width: boxWidth,
          height: size,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0
        }}
      >
        <img
          src={logoSrc}
          alt={`${name} logo`}
          onError={() => setImgFailed(true)}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            width: "auto",
            height: "auto",
            objectFit: "contain",
            display: "block"
          }}
        />
      </span>
    );
  }

  // Fallback monogram badge for custom user-entered makes
  const code =
    key === "mahindra" ? "M&M" :
    key === "volkswagen" ? "VW" :
    key === "mercedes-benz" || key === "mercedes" ? "MB" :
    (name || "?").slice(0, 2).toUpperCase();

  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 7,
        background: "#f1f5f9",
        color: "#0f172a",
        fontSize: Math.max(9, Math.round(size * 0.36)),
        fontWeight: 800,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        letterSpacing: "-0.3px"
      }}
    >
      {code}
    </span>
  );
}
