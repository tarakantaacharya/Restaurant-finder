import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./RestaurantDetailsFixed.css";

export default function RestaurantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          `${process.env.REACT_APP_API_URL || ""}/search/restaurant/${encodeURIComponent(id)}`
        );
        if (!res.ok) throw new Error("Failed to load");
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Error loading restaurant:", err);
      }
    }
    load();
  }, [id]);

  if (!data) {
    return (
      <div className="rd-loading">
        <div className="rd-spinner" />
        <p>Loading restaurant...</p>
      </div>
    );
  }

  const cuisines = data.Cuisine ? data.Cuisine.split(",").map((c) => c.trim()) : [];

  const photos = [];
  if (data.featured_image) {
    photos.push(data.featured_image, data.featured_image, data.featured_image);
  }

  const openGoogleMaps = () => {
    const lat = data.Latitude || null;
    const lng = data.Longitude || null;
    let url = "https://www.google.com/maps";
    if (lat && lng) {
      url = `https://www.google.com/maps?q=${lat},${lng}`;
    } else {
      url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${data.Address} ${data.Locality} ${data.City}`
      )}`;
    }
    window.open(url, "_blank");
  };

  const isOpenNow = (v) => {
    if (!v) return false;
    v = v.toString().toLowerCase();
    return v.includes("yes") || v.includes("open") || v === "1" || v === "true";
  };

  return (
    <div className="rd-root">

      {/* 🔥 FIXED TOPBAR */}
      <div className="rd-topbar">
        <div className="rd-topbar-inner">

          <div className="rd-left">
            <button className="rd-back-btn" onClick={() => navigate(-1)}>← Back</button>

            <div className="rd-logo" onClick={() => navigate("/")}>
              🍽️ Restaurant Finder
            </div>
          </div>

          <div className="rd-actions">
            <button className="rd-icon-btn" title="Share">🔗</button>
            <button className="rd-icon-btn" title="Favorite">❤</button>
          </div>
        </div>
      </div>

      {/* HERO IMAGE */}
      <header
        className="rd-hero"
        style={{
          backgroundImage: `url(${data.featured_image})`,
        }}
      >
        <div className="rd-hero-right">
          {photos.map((p, i) => (
            <div className="rd-thumb" key={i}><img src={p} alt="" /></div>
          ))}
          <button className="rd-view-gallery" onClick={() => window.open(data.photos_url, "_blank")}>
            🖼️ View Gallery
          </button>
        </div>
      </header>

      {/* WHITE CONTAINER */}
      <div className="rd-info-container">
        <section className="rd-headline">

          {/* LEFT SIDE DETAILS */}
          <div className="rd-headline-left">
            <h1 className="rd-title">{data.Restaurant_Name}</h1>

            <div className="rd-cuisines">
              {cuisines.slice(0, 4).map((c, i) => (
                <span className="rd-pill" key={i}>{c}</span>
              ))}
            </div>

            <p className="rd-address">
              📍 {data.Address}, {data.Locality}, {data.City}
            </p>

            <div className="rd-subinfo">
              <span className={`rd-open-badge ${isOpenNow(data.Is_delivering_now) ? "open" : "closed"}`}>
                {isOpenNow(data.Is_delivering_now) ? "Open now" : "Closed"}
              </span>

              <span className="rd-cost">
                • {data.Currency} {data.Avg_Cost_for_Two} for two
              </span>
            </div>

            <div className="rd-cta-row">
              <button className="rd-cta" onClick={openGoogleMaps}>📍 Direction</button>
              <button className="rd-cta" onClick={() => window.open(data.Restaurant_URL, "_blank")}>🔗 Share</button>
              <button className="rd-cta" onClick={() => setActiveTab("reviews")}>📝 Reviews</button>
            </div>
          </div>

          {/* RIGHT SIDE — Rating */}
          <div className="rd-headline-right">
            <div className="rd-rating-box">
              <div className="rd-rating-value">{data.Rating}</div>
              <div className="rd-rating-label">Rating</div>
              <div className="rd-total-votes">{data.Total_Votes} votes</div>
            </div>

            <div className="rd-visit">
              <button className="rd-visit-btn" onClick={() => window.open(data.Restaurant_URL, "_blank")}>
                🌐 Visit Website
              </button>

              <button className="rd-visit-outline" onClick={() => window.open(data.menu_url, "_blank")}>
                📋 Menu
              </button>
            </div>
          </div>

        </section>
      </div>

      {/* TABS */}
      <nav className="rd-tabs">
        <button className={`rd-tab ${activeTab === "overview" ? "active" : ""}`} onClick={() => setActiveTab("overview")}>Overview</button>
        <button className={`rd-tab ${activeTab === "reviews" ? "active" : ""}`} onClick={() => setActiveTab("reviews")}>Reviews</button>
        <button className={`rd-tab ${activeTab === "photos" ? "active" : ""}`} onClick={() => setActiveTab("photos")}>Photos</button>
        <button className={`rd-tab ${activeTab === "menu" ? "active" : ""}`} onClick={() => setActiveTab("menu")}>Menu</button>
      </nav>

      <main className="rd-content">
        {activeTab === "overview" && (
          <section className="rd-section">
            <h3>About</h3>
            <p className="rd-desc">{data.Restaurant_Name} serves {data.Cuisine} at {data.City}.</p>
          </section>
        )}

        {activeTab === "reviews" && (
          <section className="rd-section">
            <h3>Reviews</h3>
            <p>No detailed reviews available.</p>
          </section>
        )}

        {activeTab === "photos" && (
          <section className="rd-section">
            <h3>Photos</h3>
            <div className="rd-photos">
              {photos.map((p, i) => (
                <div className="rd-photo" key={i}><img src={p} alt="" /></div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "menu" && (
          <section className="rd-section">
            <h3>Menu</h3>
            <button className="rd-order-btn" onClick={() => window.open(data.menu_url, "_blank")}>
              See Full Menu
            </button>
          </section>
        )}
      </main>

    </div>
  );
}
