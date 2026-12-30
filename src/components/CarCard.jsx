import { useState } from "react";
import { useApp } from "../context/AppContext";
import Icon from "./Icon";
import BrandMark from "./BrandMark";
import { formatPrice, formatEMI } from "../data/cars";
import "./CarCard.css";

export function CarCard({ car, compact }) {
  const { navigate, toggleWishlist, wishlist, toggleCompare, compareCars } = useApp();
  const [photoIndex, setPhotoIndex] = useState(0);

  const wished = wishlist.some(c => c.id === car.id);
  const inCompare = compareCars.some(c => c.id === car.id);

  const photos = car.gallery && car.gallery.length > 0 ? car.gallery : [car.image];
  const currentPhoto = photos[photoIndex] || car.image;

  const nextPhoto = (e) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = (e) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const getStatusClass = (badge) => {
    if (badge === "Hot Deal") return "coral";
    if (badge === "EV") return "mint";
    if (badge === "Luxury") return "indigo";
    return "blue";
  };

  return (
    <article className={`ah-card ${compact ? "compact" : ""}`} onClick={() => navigate("detail", car)}>
      {/* Top Title Row */}
      <div className="ahc-top">
        <div className="ahc-titles">
          <h3 className="ahc-title" title={`${car.make} ${car.model}`} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <BrandMark name={car.make} size={15} />
            <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{car.make} {car.model}</span>
          </h3>
          <p className="ahc-sub">
            {car.year} · {car.type} · {car.transmission}
          </p>
        </div>

        <button
          className={`ahc-wish-btn ${wished ? "active" : ""}`}
          onClick={(e) => toggleWishlist(e, car)}
          aria-label={wished ? "Remove from saved cars" : "Save this car"}
          title={wished ? "Remove from saved cars" : "Save this car"}
        >
          <Icon name={wished ? "heartFill" : "heart"} size={15} />
        </button>
      </div>

      {/* Clean Media Stage */}
      <div className="ahc-media">
        <img
          src={currentPhoto}
          alt={`${car.year} ${car.make} ${car.model}`}
          className="ahc-img"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "/images/cars/creta.jpg";
          }}
        />

        {car.badge && (
          <span className={`ahc-pill ${getStatusClass(car.badge)}`}>
            {car.badge === "EV" && <Icon name="zap" size={10} />}
            <span>{car.badge}</span>
          </span>
        )}

        {photos.length > 1 && !compact && (
          <>
            <button className="ahc-arrow left" onClick={prevPhoto} aria-label="Previous photo">‹</button>
            <button className="ahc-arrow right" onClick={nextPhoto} aria-label="Next photo">›</button>
          </>
        )}
      </div>

      {/* Clean Spec Row */}
      <div className="ahc-specs">
        <span><Icon name="speedometer" size={13} /> {car.km.toLocaleString("en-IN")} km</span>
        <span><Icon name="fuel" size={13} /> {car.fuel}</span>
        <span><Icon name="mapPin" size={13} /> {car.location}</span>
      </div>

      {/* Clean Footer: Price + View/Compare */}
      <div className="ahc-foot">
        <div className="ahc-pricing">
          <div className="ahc-price">{formatPrice(car.price)}</div>
          <div className="ahc-emi">EMI {formatEMI(car.price)}</div>
        </div>

        <div className="ahc-actions">
          {!compact && (
            <button
              className={`ahc-cmp-btn ${inCompare ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleCompare(car);
              }}
              title="Add to compare"
            >
              {inCompare ? "Added" : "+ Compare"}
            </button>
          )}
          <span className="ahc-view-pill">
            Details <Icon name="arrowRight" size={12} />
          </span>
        </div>
      </div>
    </article>
  );
}

export function CarCardList({ car }) {
  const { navigate, toggleWishlist, wishlist, toggleCompare, compareCars } = useApp();
  const wished = wishlist.some(c => c.id === car.id);
  const inCompare = compareCars.some(c => c.id === car.id);

  return (
    <article className="ah-list-card" onClick={() => navigate("detail", car)}>
      <div className="ahlc-media">
        <img
          src={car.image}
          alt={`${car.year} ${car.make} ${car.model}`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "/images/cars/creta.jpg";
          }}
        />
        <span className="ahlc-score">
          <Icon name="shield" size={11} /> {car.inspectionScore || 95}/100
        </span>
      </div>

      <div className="ahlc-body">
        <div className="ahlc-top">
          <div>
            <span className="ahlc-meta">{car.year} · {car.make}</span>
            <h3 className="ahlc-title">{car.model}</h3>
          </div>
          <div className="ahlc-price-col">
            <div className="ahc-price">{formatPrice(car.price)}</div>
            <div className="ahc-emi">{formatEMI(car.price)} EMI</div>
          </div>
        </div>

        <div className="ahlc-specs">
          <span>{car.km.toLocaleString("en-IN")} km</span>
          <span>{car.fuel}</span>
          <span>{car.transmission}</span>
          <span>{car.owners === 1 ? "1st Owner" : `${car.owners} Owners`}</span>
          <span>{car.rto || "GJ"}</span>
        </div>

        <p className="ahlc-desc">{car.description}</p>

        <div className="ahlc-foot">
          <div className="ahlc-seller">
            <Icon name="mapPin" size={13} /> {car.location} Hub · {car.seller}
          </div>

          <div className="ahlc-btns">
            <button
              className={`ahc-cmp-btn ${inCompare ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleCompare(car);
              }}
            >
              {inCompare ? "Comparing" : "+ Compare"}
            </button>
            <button
              className={`ahc-wish-btn ${wished ? "active" : ""}`}
              onClick={(e) => toggleWishlist(e, car)}
              title="Save to Wishlist"
            >
              <Icon name={wished ? "heartFill" : "heart"} size={15} />
            </button>
            <button className="ahlc-cta" onClick={() => navigate("detail", car)}>
              View Details →
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
