# 🛠️ Code Examples & Customization Guide

## 📚 Ready-to-Use Code Snippets

This file contains copy-paste ready code snippets for common customizations and enhancements.

---

## 1️⃣ Add Back Button

### Problem
Users might want to go back to search results after viewing details.

### Solution

#### Step 1: Update RestaurantDetails.js
```javascript
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";  // ← Add useNavigate
import "./RestaurantDetails.css";

export default function RestaurantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();  // ← Add this
  const [data, setData] = useState(null);

  // ... rest of code ...

  return (
    <div className="restaurant-container">
      {/* ← ADD THIS BACK BUTTON */}
      <button 
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "20px",
          padding: "8px 15px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "14px"
        }}
      >
        ← Back to Search
      </button>

      {/* Rest of component */}
      <div className="header-section">
        ...
```

---

## 2️⃣ Add Favorites/Bookmarks Feature

### Problem
Users want to save favorite restaurants.

### Solution

#### Step 1: Update RestaurantDetails.js
```javascript
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./RestaurantDetails.css";

export default function RestaurantDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);  // ← Add this

  useEffect(() => {
    // Check if already favorited
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFavorite(favorites.includes(parseInt(id)));

    // Fetch restaurant data
    fetch(`${process.env.REACT_APP_API_URL}/search/restaurant/${id}`)
      .then((res) => res.json())
      .then(setData);
  }, [id]);

  // Toggle favorite
  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const restaurantId = parseInt(id);

    if (isFavorite) {
      // Remove from favorites
      const updated = favorites.filter(fav => fav !== restaurantId);
      localStorage.setItem("favorites", JSON.stringify(updated));
    } else {
      // Add to favorites
      favorites.push(restaurantId);
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }

    setIsFavorite(!isFavorite);
  };

  if (!data) return <p>Loading...</p>;

  return (
    <div className="restaurant-container">
      {/* ADD FAVORITE BUTTON */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button
          onClick={toggleFavorite}
          style={{
            padding: "10px 20px",
            background: isFavorite ? "#ff0050" : "#ddd",
            color: isFavorite ? "white" : "#333",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          {isFavorite ? "❤️ Remove from Favorites" : "🤍 Add to Favorites"}
        </button>
      </div>

      {/* Rest of component */}
      <div className="header-section">
        ...
```

---

## 3️⃣ Show Additional Restaurant Info

### Problem
Want to display phone number, hours, website, etc.

### Solution

#### Update RestaurantDetails.js - Add After Address
```javascript
<p className="address-text">{data.Address}, {data.City}</p>

{/* ADD THESE LINES */}
{data.Phone_Number && (
  <p style={{ color: "#666", marginTop: "10px" }}>
    <strong>📞 Phone:</strong> <a href={`tel:${data.Phone_Number}`}>{data.Phone_Number}</a>
  </p>
)}

{data.Hours && (
  <p style={{ color: "#666" }}>
    <strong>⏰ Hours:</strong> {data.Hours}
  </p>
)}

{data.Website && (
  <p style={{ color: "#666" }}>
    <strong>🌐 Website:</strong> <a href={data.Website} target="_blank" rel="noopener noreferrer">{data.Website}</a>
  </p>
)}
```

---

## 4️⃣ Add Real User Reviews Section

### Problem
Want to show actual user reviews from database.

### Solution

#### Step 1: Create new file `ReviewSection.js`
```javascript
import React, { useEffect, useState } from "react";

export default function ReviewSection({ restaurantId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/reviews/${restaurantId}`)
      .then(res => res.json())
      .then(data => {
        setReviews(data.reviews || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching reviews:", err);
        setLoading(false);
      });
  }, [restaurantId]);

  if (loading) return <p>Loading reviews...</p>;

  return (
    <div className="reviews-section">
      <h3>Customer Reviews</h3>
      
      {reviews.length === 0 ? (
        <p>No reviews yet. Be the first to review!</p>
      ) : (
        reviews.map((review, index) => (
          <div key={index} className="review-card" style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>{review.userName}</strong>
              <span>⭐ {review.rating}</span>
            </div>
            <p style={{ fontSize: "14px", color: "#666" }}>{review.createdAt}</p>
            <p>{review.comment}</p>
          </div>
        ))
      )}
    </div>
  );
}
```

#### Step 2: Add to RestaurantDetails.js
```javascript
import ReviewSection from "./ReviewSection";

// Inside the component JSX, add:
<ReviewSection restaurantId={id} />
```

---

## 5️⃣ Add Related Restaurants

### Problem
Show similar restaurants on the details page.

### Solution

#### Create new file `RelatedRestaurants.js`
```javascript
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function RelatedRestaurants({ cuisine, currentId }) {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/search/list?q=${cuisine}`)
      .then(res => res.json())
      .then(data => {
        // Filter out current restaurant
        const related = (data.results || [])
          .filter(r => r.Restaurant_ID !== currentId)
          .slice(0, 4);
        setRestaurants(related);
      });
  }, [cuisine, currentId]);

  if (restaurants.length === 0) return null;

  return (
    <div style={{ marginTop: "50px" }}>
      <h2>More {cuisine} Restaurants</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "15px",
        marginTop: "20px"
      }}>
        {restaurants.map(r => (
          <Link 
            key={r.Restaurant_ID}
            to={`/restaurant/${r.Restaurant_ID}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              overflow: "hidden",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <img 
                src={r.featured_image} 
                alt={r.Restaurant_Name}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
              <div style={{ padding: "10px" }}>
                <h4 style={{ margin: "0 0 5px 0" }}>{r.Restaurant_Name}</h4>
                <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>
                  ⭐ {r.Rating}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
```

#### Add to RestaurantDetails.js
```javascript
import RelatedRestaurants from "./RelatedRestaurants";

// In the JSX:
<RelatedRestaurants cuisine={data.Cuisine} currentId={parseInt(id)} />
```

---

## 6️⃣ Change Color Theme

### In RestaurantDetails.css

#### Option 1: Modern Dark Theme
```css
.visit-btn {
  background: #1a1a1a;
  color: #fff;
}

.visit-btn:hover {
  background: #333;
}

.tab.active {
  color: #1a1a1a;
  border-bottom-color: #1a1a1a;
}

.dining {
  background: #e8f5e9;
  color: #2e7d32;
}

.delivery {
  background: #fff3e0;
  color: #e65100;
}
```

#### Option 2: Vibrant Blue Theme
```css
.visit-btn {
  background: #007bff;
}

.visit-btn:hover {
  background: #0056b3;
}

.tab.active {
  color: #007bff;
  border-bottom-color: #007bff;
}

.dining {
  background: #cfe9ff;
  color: #004085;
}

.delivery {
  background: #d1ecf1;
  color: #0c5460;
}
```

#### Option 3: Green Eco Theme
```css
.visit-btn {
  background: #28a745;
}

.visit-btn:hover {
  background: #218838;
}

.tab.active {
  color: #28a745;
  border-bottom-color: #28a745;
}

.dining {
  background: #d4edda;
  color: #155724;
}

.delivery {
  background: #cce5ff;
  color: #004085;
}
```

---

## 7️⃣ Add Loading Skeleton

### Problem
Show prettier loading state instead of "Loading..."

### Solution

#### Create LoadingSkeleton.js
```javascript
import React from "react";

export default function LoadingSkeleton() {
  return (
    <div style={{ padding: "30px", animation: "pulse 2s infinite" }}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .skeleton {
          background: #ddd;
          borderRadius: "4px",
          marginBottom: "10px"
        }
      `}</style>
      
      {/* Skeleton for title */}
      <div className="skeleton" style={{ height: "40px", width: "60%" }} />
      
      {/* Skeleton for subtitle */}
      <div className="skeleton" style={{ height: "20px", width: "40%", marginTop: "10px" }} />
      
      {/* Skeleton for address */}
      <div className="skeleton" style={{ height: "20px", width: "50%", marginTop: "20px" }} />
      
      {/* Skeleton for image */}
      <div className="skeleton" style={{ height: "300px", marginTop: "20px" }} />
    </div>
  );
}
```

#### Use in RestaurantDetails.js
```javascript
import LoadingSkeleton from "./LoadingSkeleton";

// Replace the loading message:
if (!data) return <LoadingSkeleton />;
```

---

## 8️⃣ Add Share Functionality

### Problem
Users want to share restaurant on social media.

### Solution

#### Update Button Row in RestaurantDetails.js
```javascript
<div className="button-row">
  <button 
    className="action-btn"
    onClick={() => {
      const text = `Check out ${data.Restaurant_Name}! ${data.Cuisine} restaurant in ${data.City}. Rating: ${data.Rating} ⭐`;
      navigator.share({
        title: data.Restaurant_Name,
        text: text,
        url: window.location.href
      }).catch(err => {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      });
    }}
  >
    Share
  </button>
  
  <button 
    className="action-btn"
    onClick={() => {
      const whatsappUrl = `https://wa.me/?text=Check out ${data.Restaurant_Name}! ${window.location.href}`;
      window.open(whatsappUrl, "_blank");
    }}
  >
    WhatsApp
  </button>
  
  <button 
    className="action-btn"
    onClick={() => {
      const twitterUrl = `https://twitter.com/intent/tweet?text=Check out ${data.Restaurant_Name}! ${window.location.href}`;
      window.open(twitterUrl, "_blank");
    }}
  >
    Twitter
  </button>
</div>
```

---

## 9️⃣ Add Rating/Review Form

### Problem
Allow users to submit reviews.

### Solution

#### Create ReviewForm.js
```javascript
import React, { useState } from "react";

export default function ReviewForm({ restaurantId, onSubmit }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/reviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            restaurantId,
            rating,
            comment,
            userName: "Anonymous User"
          })
        }
      );

      if (response.ok) {
        alert("Review submitted!");
        setComment("");
        setRating(5);
        onSubmit?.();
      }
    } catch (err) {
      console.error("Error submitting review:", err);
      alert("Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "30px", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h3>Leave a Review</h3>
      
      <div style={{ marginBottom: "15px" }}>
        <label>Rating:</label>
        <select 
          value={rating} 
          onChange={(e) => setRating(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          <option value="1">1 Star</option>
          <option value="2">2 Stars</option>
          <option value="3">3 Stars</option>
          <option value="4">4 Stars</option>
          <option value="5">5 Stars</option>
        </select>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Comment:</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience..."
          style={{
            width: "100%",
            height: "100px",
            marginTop: "5px",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "4px",
            fontFamily: "inherit"
          }}
          required
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        style={{
          padding: "10px 20px",
          background: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer"
        }}
      >
        {submitting ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}
```

---

## 🔟 Add Search Box on Details Page

### Problem
Users might want to search from details page without going back.

### Solution

#### Add to top of RestaurantDetails.js
```javascript
import { useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar";

export default function RestaurantDetails() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const handleSearch = (query) => {
    navigate(`/?q=${query}`);
  };

  return (
    <div className="restaurant-container">
      <SearchBar onSearch={handleSearch} />
      {/* Rest of component */}
    </div>
  );
}
```

---

## API Enhancement Examples

### Backend: Add Reviews Endpoint

#### Add to server/src/routes/search.js
```javascript
// Get reviews for restaurant
router.get('/reviews/:restaurantId', async (req, res) => {
  const { restaurantId } = req.params;

  const sql = `
    SELECT * 
    FROM restaurant_reviews 
    WHERE Restaurant_ID = ? 
    ORDER BY created_at DESC 
    LIMIT 10
  `;

  const [rows] = await db.query(sql, [restaurantId]);
  res.json({ reviews: rows });
});

// Post new review
router.post('/reviews', async (req, res) => {
  const { restaurantId, rating, comment, userName } = req.body;

  const sql = `
    INSERT INTO restaurant_reviews 
    (Restaurant_ID, user_name, rating, comment, created_at)
    VALUES (?, ?, ?, ?, NOW())
  `;

  try {
    await db.query(sql, [restaurantId, userName, rating, comment]);
    res.json({ success: true, message: "Review added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
```

---

## Testing Examples

### Test RestaurantDetails Component
```javascript
import React from "react";
import { render, screen } from "@testing-library/react";
import RestaurantDetails from "./RestaurantDetails";

describe("RestaurantDetails", () => {
  test("displays restaurant name", () => {
    render(<RestaurantDetails />);
    // Add your assertions
  });

  test("fetches data on mount", () => {
    // Mock fetch
    // Verify API call
  });

  test("displays visit button", () => {
    render(<RestaurantDetails />);
    const button = screen.getByText("Visit Original Restaurant Website →");
    expect(button).toBeInTheDocument();
  });
});
```

---

## 🎯 Summary

Use these snippets to:
- ✅ Add back button
- ✅ Save favorites
- ✅ Show more info
- ✅ Display reviews
- ✅ Recommend similar restaurants
- ✅ Change colors
- ✅ Improve loading state
- ✅ Add social sharing
- ✅ Let users review
- ✅ Add search from details page

Copy, paste, and customize! 🚀
