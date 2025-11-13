import React, { useEffect, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import "./SearchResults.css";

export default function SearchResults() {
  const [params] = useSearchParams();
  const query = params.get("q");
  const pageParam = parseInt(params.get("page") || "1", 10);
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(pageParam);

  useEffect(() => {
    if (!query) return;
    const fetchData = async () => {
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/search/list?q=${encodeURIComponent(query)}&page=${page}`);
        const json = await res.json();
        // Backend returns up to N items; we display 9 per page client-side
        const results = Array.isArray(json.results) ? json.results : [];
        setData(results.slice(0,9)); // show per-page 9 (client-side)
        setPages(json.pages || Math.ceil((json.total || results.length) / 9));
      } catch (err) {
        console.error(err);
        setData([]);
      }
    };
    fetchData();
  }, [query, page]);

  if (!query) return <h2 style={{ padding: 24 }}>No keyword provided.</h2>;

  const visiblePages = 5;
  const startPage = Math.floor((page - 1) / visiblePages) * visiblePages + 1;
  const endPage = Math.min(startPage + visiblePages - 1, pages);

  const goTo = (p) => {
    setPage(p);
    navigate(`/results?q=${encodeURIComponent(query)}&page=${p}`);
  };

  return (
  <>
    <div className="topbar">
      <h2 className="logo-text" onClick={() => navigate('/')}>🍽️ Restaurant Finder</h2>

      {/* Back button moved to RIGHT side */}
      <button className="top-back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
    </div>

    <div
      className="results-root"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/images/img2.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="results-container">

        {/* Removed "Showing results for" */}
        {/* <h1 className="results-title">Showing results for: "{query}"</h1> */}

        <div className="restaurant-grid">
          {data.length === 0 && <div style={{ padding: 20 }}>No results found.</div>}

          {data.map((r) => (
            <div key={r.Restaurant_ID} className="restaurant-card">
              <img
                src={r.featured_image || `${process.env.PUBLIC_URL}/images/img2.jpg`}
                className="restaurant-img"
                alt={r.Restaurant_Name}
              />

              <h3 className="r-name">{r.Restaurant_Name}</h3>

              <p>🍽 <b>Cuisine:</b> {r.Cuisine}</p>
              <p>📍 <b>City:</b> {r.City}</p>
              <p>⭐ <b>Rating:</b> {r.Rating}</p>
              <p>💰 <b>Avg Cost:</b> {r.Currency} {r.Avg_Cost_for_Two}</p>

              <Link to={`/restaurant/${r.Restaurant_ID}`}>
                <button className="view-btn">View Details →</button>
              </Link>
            </div>
          ))}
        </div>

        <div className="pagination">
          <button
            disabled={page === 1}
            className="page-btn"
            onClick={() => goTo(page - 1)}
          >
            ← Prev
          </button>

          {Array.from({ length: endPage - startPage + 1 }, (_, i) => {
            const p = startPage + i;
            return (
              <button
                key={p}
                onClick={() => goTo(p)}
                className={`page-btn ${p === page ? "active" : ""}`}
              >
                {p}
              </button>
            );
          })}

          <button
            disabled={page === pages}
            className="page-btn"
            onClick={() => goTo(page + 1)}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  </>
);

}
