# Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Install PostgreSQL
- Download from https://www.postgresql.org/download/
- Create database: `createdb restaurantdb`
- Load schema: `psql restaurantdb -f database/schema.sql`

### Step 2: Backend

```powershell
cd server
npm install
# Edit .env with your database credentials
npm run dev
```

Server runs on **http://localhost:4000**

### Step 3: Frontend (New Terminal)

```powershell
cd client
npm install
npm start
```

Frontend runs on **http://localhost:3000**

---

## 🧪 Test It

1. **Go to** http://localhost:3000
2. **Search** for "pizza" or upload an image
3. **See results** from your database

---

## ⚙️ Configuration

### PostgreSQL
```
Host: localhost
Port: 5432
Database: restaurantdb
User: postgres (default)
Password: your_password
```

### .env Files

**server/.env:**
```
DATABASE_URL=postgres://postgres:YOUR_PASSWORD@localhost:5432/restaurantdb
JWT_SECRET=my_secret_key_12345
PORT=4000
FRONTEND_URL=http://localhost:3000
```

**client/.env:**
```
REACT_APP_API_URL=http://localhost:4000
```

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| `ENOENT: no such file or directory` | Make sure you're in the right folder |
| `FATAL: password authentication failed` | Check PostgreSQL password in .env |
| `Cannot find module 'pg'` | Run `npm install` in server folder |
| `Cannot find module 'react'` | Run `npm install` in client folder |
| `CORS error` | Make sure backend is running on port 4000 |

---

## 📊 Database

Sample restaurant already loaded from `database/schema.sql`:
- **Name:** Amber
- **City:** New Delhi
- **Cuisine:** North Indian, Chinese, Mughlai
- **Rating:** 2.6 ⭐

Add more restaurants by inserting rows into the restaurants table.

---

## 🎯 Next Steps

1. ✅ Get it running locally
2. ✅ Test search functionality
3. ✅ Create user accounts
4. ✅ Try image-based search (upload a food photo!)
5. 📦 Deploy to cloud (Render + Vercel guides coming)

---

**Questions?** Check README.md for detailed docs.
