const express = require('express');
const router = express.Router();
const db = require('../db');

// ====================== SUGGESTIONS ======================
router.get('/suggest', async (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  if (!q) return res.json({ suggestions: [] });

  const search = `%${q}%`;

  const sql = `
    SELECT Restaurant_ID, Restaurant_Name, featured_image, Restaurant_URL, Cuisine, City
    FROM zomato_new
    WHERE LOWER(Restaurant_Name) LIKE ?
       OR LOWER(Cuisine) LIKE ?
       OR LOWER(City) LIKE ?
       OR LOWER(Locality) LIKE ?
    LIMIT 8
  `;

  const [rows] = await db.query(sql, [search, search, search, search]);
  res.json({ suggestions: rows });
});


// ====================== FULL LIST WITH PAGINATION ======================
router.get('/list', async (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  const page = parseInt(req.query.page) || 1;
  const limit = 9;
  const offset = (page - 1) * limit;

  const search = `%${q}%`;

  // MAIN PAGINATED QUERY (LIMIT/OFFSET must NOT use placeholders in MySQL)
  const sql = `
    SELECT *
    FROM zomato_new
    WHERE LOWER(Restaurant_Name) LIKE ?
       OR LOWER(Cuisine) LIKE ?
       OR LOWER(City) LIKE ?
       OR LOWER(Locality) LIKE ?
    LIMIT ${limit} OFFSET ${offset}
  `;

  const [results] = await db.query(sql, [
    search,
    search,
    search,
    search
  ]);

  // COUNT QUERY (for total pages)
  const countSql = `
    SELECT COUNT(*) AS total
    FROM zomato_new
    WHERE LOWER(Restaurant_Name) LIKE ?
       OR LOWER(Cuisine) LIKE ?
       OR LOWER(City) LIKE ?
       OR LOWER(Locality) LIKE ?
  `;

  const [count] = await db.query(countSql, [
    search,
    search,
    search,
    search
  ]);

  res.json({
    results,
    total: count[0].total,
    page,
    pages: Math.ceil(count[0].total / limit)
  });
});


// ====================== SINGLE RESTAURANT DETAILS ======================
router.get('/restaurant/:id', async (req, res) => {
  const id = req.params.id;

  const sql = `
    SELECT *
    FROM zomato_new
    WHERE Restaurant_ID = ?
  `;

  const [rows] = await db.query(sql, [id]);

  if (rows.length === 0) {
    return res.status(404).json({ error: "Restaurant not found" });
  }

  res.json(rows[0]);
});


module.exports = router;
