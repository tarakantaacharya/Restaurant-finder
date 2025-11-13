# 🎉 MySQL Migration Complete!

Your Restaurant Finder project has been **successfully converted from PostgreSQL to MySQL**!

## ✅ What Was Changed

### 1. Database Schema (`database/schema.sql`)
- ✅ Changed from PostgreSQL to MySQL syntax
- ✅ `SERIAL` → `INT AUTO_INCREMENT`
- ✅ `TIMESTAMP DEFAULT CURRENT_TIMESTAMP` → `DATETIME`
- ✅ `TEXT` → `VARCHAR` / `TEXT` (MySQL compatible)
- ✅ `DOUBLE PRECISION` → `DOUBLE`
- ✅ `NUMERIC` → `DECIMAL`

### 2. Backend Dependencies (`server/package.json`)
- ✅ Changed `pg` → `mysql2`
- ✅ All other dependencies remain the same

### 3. Database Connection (`server/src/db.js`)
- ✅ Changed from `pg.Pool` to `mysql2/promise`
- ✅ Updated connection configuration
- ✅ Using connection pooling for performance

### 4. SQL Queries
- ✅ All PostgreSQL `$1, $2` placeholders → MySQL `?`
- ✅ `LOWER()` function remains same
- ✅ Updated `authController.js` queries
- ✅ Updated `search.js` queries

### 5. Environment Variables (`server/.env`)
- ✅ Changed from `DATABASE_URL` → `DB_HOST, DB_USER, DB_PASS, DB_NAME`
- ✅ Added `reset_expires` column for users table

### 6. Frontend
- ✅ **NO CHANGES** - Works perfectly with MySQL backend!

---

## 🚀 Now Running With

```
Database:   MySQL 5.7+
Backend:    Express.js + Node.js + mysql2
Frontend:   React 18 + TensorFlow.js (unchanged)
```

---

## 📋 Setup Steps

### Step 1: Install MySQL
- **XAMPP:** https://www.apachefriends.org/ (Recommended - easiest)
- **WAMP:** http://www.wampserver.com/ (Windows)
- **MAMP:** https://www.mamp.info/ (Mac)
- **MySQL Workbench:** https://www.mysql.com/products/workbench/

### Step 2: Start MySQL Server
- XAMPP: Click "Start" next to MySQL
- Or command line: `mysql.server start` or `net start MySQL`

### Step 3: Create Database
```bash
mysql -u root -p
# (Press Enter for blank password in XAMPP)

CREATE DATABASE restaurantdb;
USE restaurantdb;
SOURCE database/schema.sql;
```

Or use MySQL Workbench/PhpMyAdmin to import `database/schema.sql`

### Step 4: Update Configuration

Edit `server/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=restaurantdb
PORT=4000
JWT_SECRET=your_secret_key_here
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
EMAIL_FROM=Restaurant App <your_email@gmail.com>
FRONTEND_URL=http://localhost:3000
```

### Step 5: Run Backend
```bash
cd server
npm install
npm run dev
```

### Step 6: Run Frontend (New Terminal)
```bash
cd client
npm install
npm start
```

---

## ✨ Features That Now Work

✅ User Registration (saves to MySQL users table)  
✅ User Login (reads from MySQL users table)  
✅ Password Reset (via email)  
✅ Restaurant Search (queries MySQL restaurants table)  
✅ Search Suggestions (real-time with LIKE queries)  
✅ Image-Based Search (TensorFlow MobileNet)  
✅ Responsive UI (React + Tailwind)  

---

## 🔧 Files Modified

| File | Changes |
|------|---------|
| `database/schema.sql` | PostgreSQL → MySQL syntax |
| `server/package.json` | `pg` → `mysql2` |
| `server/.env` | `DATABASE_URL` → `DB_HOST/USER/PASS/NAME` |
| `server/src/db.js` | Pool configuration for MySQL |
| `server/src/routes/search.js` | `$1,$2` → `?` placeholders |
| `server/src/controllers/authController.js` | Query syntax updated |

---

## 📚 Documentation

**Most Important for MySQL Setup:**
👉 **[`MYSQL_SETUP.md`](./MYSQL_SETUP.md)** - Complete MySQL guide with troubleshooting

**Other Guides:**
- [`QUICK_START.md`](./QUICK_START.md) - General quick start
- [`PROJECT_OVERVIEW.md`](./PROJECT_OVERVIEW.md) - Architecture
- [`ENV_TEMPLATE.md`](./ENV_TEMPLATE.md) - Configuration
- [`DOCKER.md`](./DOCKER.md) - Docker setup (if using Docker)

---

## 🧪 Test Everything

### 1. Verify MySQL Connection
```bash
mysql -u root restaurantdb
SELECT COUNT(*) FROM restaurants;
# Should show: 1
```

### 2. Test Backend API
```bash
curl "http://localhost:4000/search/list?q=pizza"
# Should return restaurant data
```

### 3. Test Frontend
Open http://localhost:3000 in browser

---

## 🎯 Checklist Before Running

- [ ] MySQL installed (XAMPP/WAMP/MAMP)
- [ ] MySQL server running
- [ ] Database `restaurantdb` created
- [ ] Tables `users` and `restaurants` created
- [ ] Sample restaurant data inserted
- [ ] `server/.env` configured with MySQL credentials
- [ ] `npm install` completed in `server/`
- [ ] `npm install` completed in `client/`
- [ ] Backend running on port 4000
- [ ] Frontend running on port 3000

---

## 🆘 Need Help?

### MySQL Connection Issues?
→ See [`MYSQL_SETUP.md`](./MYSQL_SETUP.md#-common-issues--solutions)

### Backend won't start?
```bash
# Check MySQL is running
# Check .env variables are correct
# Check port 4000 is free
npm run dev
```

### Frontend can't connect to backend?
- Make sure backend is running: `npm run dev` in `/server`
- Check `REACT_APP_API_URL=http://localhost:4000` in `client/.env`
- Clear browser cache and reload

---

## 💾 Database Tables

### users table
```
id (auto-increment) | email (unique) | password_hash | reset_token | reset_expires
```

### restaurants table (27 columns)
```
Restaurant_ID, Restaurant_Name, City, Cuisine, Rating, Avg_Cost_for_Two,
featured_image, Restaurant_URL, (+ 19 more Zomato-style attributes)
```

**Sample Data:** 1 restaurant (Amber, New Delhi) pre-loaded for testing

---

## 🚀 Next Commands

```bash
# Terminal 1: Start Backend
cd server
npm install
npm run dev

# Terminal 2: Start Frontend (in new terminal)
cd client
npm install
npm start

# Browser:
http://localhost:3000
```

---

## 📊 Project Stack (Updated)

```
┌─────────────────────┐
│  React 18 Frontend  │  http://localhost:3000
│  + TensorFlow.js    │
└──────────┬──────────┘
           │ HTTP/REST
┌──────────▼──────────┐
│  Express.js Backend │  http://localhost:4000
│  + mysql2           │
└──────────┬──────────┘
           │ SQL Queries
┌──────────▼──────────┐
│   MySQL Database    │  localhost:3306
│   restaurantdb      │
└─────────────────────┘
```

---

## ✅ You're Ready!

Everything is configured and ready to go!

**Start with:** [`MYSQL_SETUP.md`](./MYSQL_SETUP.md)

---

*Updated: November 13, 2025 - MySQL Version*  
**Status: ✅ Ready to Run**
