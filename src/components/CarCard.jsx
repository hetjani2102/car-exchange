import { useState } from "react";
import { useApp } from "../context/AppContext";
import Icon from "./Icon";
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

  return (
    <div className={`pro-car-card ${compact ? "compact" : ""}`} onClick={() => navigate("detail", car)}>
      {/* Image Container with Interactive Photo Dots */}
      <div className="pcc-img-frame">
        <img
          src={currentPhoto}
          alt={`${car.year} ${car.make} ${car.model}`}
          className="pcc-img"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80";
          }}
        />

        {/* Top Badges */}
        <div className="pcc-top-badges">
          {car.badge && (
            <span className={`pcc-badge-chip ${car.badge === "Hot Deal" ? "hot" : car.badge === "Luxury" ? "luxury" : "certified"}`}>
              {car.badge}
            </span>
          )}
          {car.inspectionScore && (
            <span className="pcc-inspection-score">
              <Icon name="shield" size={11} /> {car.inspectionScore}/100 Inspected
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          className={`pcc-wish-btn ${wished ? "active" : ""}`}
          onClick={(e) => toggleWishlist(e, car)}
          title={wished ? "Remove from saved cars" : "Save this car"}
        >
          <Icon name={wished ? "heartFill" : "heart"} size={16} />
        </button>

        {/* Multi-Photo Carousel Controls (Only if > 1 photo) */}
        {photos.length > 1 && !compact && (
          <>
            <button className="pcc-arrow left" onClick={prevPhoto} title="Previous photo">
              ‹
            </button>
            <button className="pcc-arrow right" onClick={nextPhoto} title="Next photo">
              ›
            </button>
            <div className="pcc-photo-dots">
              {photos.map((_, i) => (
                <span
                  key={i}
                  className={`pcc-dot ${photoIndex === i ? "active" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhotoIndex(i);
                  }}
                />
              ))}
            </div>
          </>
        )}

        {/* Bottom Tag on image */}
        <div className="pcc-img-bottom-meta">
          <span>{car.rto || "GJ Registered"}</span>
          <span>{car.owners === 1 ? "1st Owner" : `${car.owners} Owners`}</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="pcc-body">
        {/* Title & Trim */}
        <div className="pcc-header">
          <div className="pcc-year-make">{car.year} {car.make}</div>
          <h3 className="pcc-model" title={car.model}>{car.model}</h3>
        </div>

        {/* Spec Row */}
        <div className="pcc-spec-strip">
          <span className="pcc-spec-pill">{car.km.toLocaleString("en-IN")} km</span>
          <span className="pcc-sep">•</span>
          <span className="pcc-spec-pill">{car.fuel}</span>
          <span className="pcc-sep">•</span>
          <span className="pcc-spec-pill">{car.transmission}</span>
        </div>

        {/* Pricing Block */}
        <div className="pcc-price-block">
          <div className="pcc-main-price">{formatPrice(car.price)}</div>
          <div className="pcc-emi-line">
            EMI <strong>{formatEMI(car.price)}</strong> <span className="pcc-zero-tag">Zero Downpayment</span>
          </div>
        </div>

        {/* Location & Delivery */}
        <div className="pcc-footer-info">
          <span className="pcc-location">
            <Icon name="mapPin" size={12} /> {car.location}, Gujarat
          </span>
          <span className="pcc-testdrive-tag">Free Home Test Drive</span>
        </div>

        {/* Bottom Compare Trigger */}
        {!compact && (
          <div className="pcc-card-actions">
            <button
              className={`pcc-compare-toggle ${inCompare ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleCompare(car);
              }}
            >
              <input
                type="checkbox"
                checked={inCompare}
                readOnly
                className="pcc-chk"
              />
              <span>{inCompare ? "Added to Compare" : "Compare Specs"}</span>
            </button>
            <span className="pcc-view-link">View Details →</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function CarCardList({ car }) {
  const { navigate, toggleWishlist, wishlist, toggleCompare, compareCars } = useApp();
  const wished = wishlist.some(c => c.id === car.id);
  const inCompare = compareCars.some(c => c.id === car.id);

  return (
    <div className="pro-car-list-item" onClick={() => navigate("detail", car)}>
      <div className="pcli-image-wrap">
        <img
          src={car.image}
          alt={`${car.year} ${car.make} ${car.model}`}
          loading="lazy"
        />
        <span className="pcli-score-pill">
          <Icon name="shield" size={11} /> {car.inspectionScore || 95}/100 Inspected
        </span>
      </div>

      <div className="pcli-content">
        <div className="pcli-header">
          <div>
            <span className="pcli-make-year">{car.year} {car.make}</span>
            <h3 className="pcli-title">{car.model}</h3>
          </div>
          <div className="pcli-price-wrap">
            <div className="pcli-price">{formatPrice(car.price)}</div>
            <div className="pcli-emi">{formatEMI(car.price)} EMI</div>
          </div>
        </div>

        <div className="pcli-specs-row">
          <span className="pcli-spec"><strong>{car.km.toLocaleString("en-IN")}</strong> km</span>
          <span className="pcli-spec"><strong>{car.fuel}</strong></span>
          <span className="pcli-spec"><strong>{car.transmission}</strong></span>
          <span className="pcli-spec"><strong>{car.owners === 1 ? "Single Owner" : `${car.owners} Owners`}</strong></span>
          <span className="pcli-spec"><strong>{car.rto || "GJ"}</strong> RTO</span>
        </div>

        <p className="pcli-desc">{car.description}</p>

        <div className="pcli-footer">
          <div className="pcli-seller-loc">
            <Icon name="mapPin" size={13} /> {car.location} Hub • {car.seller}
          </div>

          <div className="pcli-actions">
            <button
              className={`pcli-compare-btn ${inCompare ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleCompare(car);
              }}
            >
              {inCompare ? "Comparing" : "+ Compare"}
            </button>
            <button
              className={`pcli-wish-btn ${wished ? "active" : ""}`}
              onClick={(e) => toggleWishlist(e, car)}
              title="Save to Wishlist"
            >
              <Icon name={wished ? "heartFill" : "heart"} size={16} />
            </button>
            <button className="pcli-book-btn" onClick={() => navigate("detail", car)}>
              Schedule Test Drive →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
