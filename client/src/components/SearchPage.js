import React, { useState, useEffect, useRef } from "react";
import * as mobilenet from "@tensorflow-models/mobilenet";
import "@tensorflow/tfjs";
import { useNavigate } from "react-router-dom";
import "./SearchPage.css";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [model, setModel] = useState(null);
  const fileRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    mobilenet.load().then((m) => {
      if (mounted) setModel(m);
    });
    return () => (mounted = false);
  }, []);

  async function fetchSuggestions(txt) {
    setQ(txt);
    if (!txt) return setSuggestions([]);

    try {
      const res = await fetch(
        `${process.env.REACT_APP_API_URL}/search/suggest?q=${encodeURIComponent(
          txt
        )}`
      );
      const data = await res.json();
      setSuggestions(data.suggestions || []);
    } catch (err) {
      console.error("Suggestions error:", err);
      setSuggestions([]);
    }
  }

  function handleSearch() {
    if (!q) return;
    navigate(`/results?q=${encodeURIComponent(q)}&page=1`);
  }

  async function onImage(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!model) {
      navigate(`/results?q=image&page=1`);
      return;
    }

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = async () => {
      try {
        const preds = await model.classify(img);
        const keyword = preds.length
          ? preds[0].className.split(",")[0]
          : "food";
        setQ(keyword);
        navigate(`/results?q=${encodeURIComponent(keyword)}&page=1`);
      } catch (err) {
        console.error("Image error:", err);
        navigate(`/results?q=image&page=1`);
      }
    };
  }

  return (
    <>
      <div className="topbar">
        <h2 className="logo-text">🍽️ Restaurant Finder</h2>
      </div>

      <div
        className="search-page-hero"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/images/img1.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="hero-content">

          <div className="header-section">
            <h1 className="app-logo">Restaurant Finder</h1>
            <p className="tagline">Find restaurants, cuisines & places near you</p>
          </div>

          {/* WRAPPER FIX — absolute dropdown anchor */}
          <div className="suggestions-wrapper">

            <div className="search-input-wrapper">
              <span className="search-icon">🔍</span>

              <input
                type="text"
                value={q}
                onChange={(e) => fetchSuggestions(e.target.value)}
                placeholder="Search restaurants, cuisines, or cities..."
                className="search-input-field"
              />

              {q && (
                <span
                  className="clear-icon"
                  onClick={() => {
                    setQ("");
                    setSuggestions([]);
                  }}
                >
                  ✕
                </span>
              )}
            </div>

            {/* ABSOLUTE DROPDOWN — does NOT move the layout */}
            {suggestions.length > 0 && (
              <div className="suggestions-dropdown">
                <div className="suggestions-header">Suggestions</div>
                <div className="suggestions-list">
                  {suggestions.map((s) => (
                    <div
                      key={s.Restaurant_ID}
                      className="suggestion-item"
                      onClick={() =>
                        navigate(
                          `/results?q=${encodeURIComponent(
                            s.Restaurant_Name
                          )}&page=1`
                        )
                      }
                    >
                      <div className="suggestion-icon">🍴</div>
                      <div className="suggestion-content">
                        <div className="suggestion-name">{s.Restaurant_Name}</div>
                        <div className="suggestion-meta">
                          {s.Cuisine} • {s.City}
                        </div>
                      </div>
                      <div className="suggestion-arrow">→</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          <div className="action-buttons">
            <button
              className="search-action-btn primary"
              onClick={handleSearch}
              disabled={!q}
            >
              Search
            </button>

            <label className="search-action-btn secondary">
              <span>📸 Image</span>
              <input
                type="file"
                accept="image/*"
                ref={fileRef}
                onChange={onImage}
                hidden
              />
            </label>
          </div>

          <div className="stats-section">
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Restaurants</span>
            </div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Cuisines</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Quality</span>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
