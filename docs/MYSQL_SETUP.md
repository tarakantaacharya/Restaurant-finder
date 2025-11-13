# 🗄️ MySQL Setup Guide for Restaurant Finder

This project is now **100% MySQL compatible**!

## ✅ Prerequisites

You need ONE of these installed:

### Option 1: XAMPP (Windows, Mac, Linux)
- Download: https://www.apachefriends.org/
- Includes: Apache + MySQL + PHP
- **Easiest for beginners!**

### Option 2: WAMP (Windows Only)
- Download: http://www.wampserver.com/

### Option 3: MAMP (Mac)
- Download: https://www.mamp.info/

### Option 4: MySQL Workbench (All Platforms)
- Download: https://www.mysql.com/products/workbench/

### Option 5: Docker (Advanced)
- Run MySQL in container (we have docker-compose.yml)

---

## 🚀 QUICK SETUP (5 Minutes)

### Step 1: Start MySQL Server

**XAMPP:**
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Wait for it to turn green ✅

**Or Command Line:**
```bash
# Windows
mysql -u root -p

# Mac/Linux
mysql -u root
```

---

### Step 2: Create Database

**Option A: Using MySQL Command Line**

```bash
# Connect to MySQL
mysql -u root -p

# Paste password (default is blank for XAMPP)
# Then run:
CREATE DATABASE restaurantdb;
USE restaurantdb;

# Copy-paste the entire schema.sql file content
# Or load from file:
SOURCE /path/to/database/schema.sql;
```

**Option B: Using MySQL Workbench**

1. Open MySQL Workbench
2. Connect to localhost
3. Create new schema: `restaurantdb`
4. Open `database/schema.sql`
5. Click ⚡ (Execute) button

**Option C: Using PhpMyAdmin (XAMPP)**

1. Open http://localhost/phpmyadmin
2. Click "New" → Type: `restaurantdb`
3. Click "Create"
4. Click "Import" tab
5. Select `database/schema.sql` file
6. Click "Import" button

---

### Step 3: Configure Backend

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
SMTP_PASS=your_email_password
EMAIL_FROM=Restaurant App <your_email@gmail.com>
FRONTEND_URL=http://localhost:3000
```

**Note:** For XAMPP, MySQL password is usually blank (empty string)

---

### Step 4: Install Dependencies & Run

```bash
cd server
npm install
npm run dev
```

Backend running on: http://localhost:4000 ✅

---

### Step 5: Run Frontend

```bash
cd client
npm install
npm start
```

Frontend running on: http://localhost:3000 ✅

---

## 📊 Database Tables

### After setup, you'll have 2 tables:

**users** (for login/register)
```
id (auto-increment) | email | password_hash | reset_token | reset_expires
```

**restaurants** (27 columns - Zomato data)
```
Restaurant_ID, Restaurant_Name, City, Cuisine, Rating, ...
(1 sample restaurant already loaded)
```

---

## 🔧 Common Issues & Solutions

### "Access denied for user 'root'@'localhost'"

**Cause:** Wrong password

**Solution:**
```bash
# Try without password (XAMPP default)
mysql -u root

# Or with password
mysql -u root -p
# (press Enter, then enter your password)
```

---

### "Can't connect to MySQL server"

**Cause:** MySQL not running

**Solution:**
- **XAMPP:** Click "Start" next to MySQL
- **Command line:** `mysql.server start` (Mac) or `net start MySQL` (Windows)

---

### "Unknown database 'restaurantdb'"

**Cause:** Database not created

**Solution:**
```bash
mysql -u root
CREATE DATABASE restaurantdb;
USE restaurantdb;
SOURCE database/schema.sql;
```

---

### "Table 'restaurantdb.users' doesn't exist"

**Cause:** Schema not loaded

**Solution:**
```bash
mysql -u root restaurantdb < database/schema.sql
```

---

### Backend won't connect to database

**Check .env file:**
```bash
DB_HOST=localhost      # ✅ Correct
DB_USER=root           # ✅ Correct (default)
DB_PASS=               # ✅ Leave blank (XAMPP)
DB_NAME=restaurantdb   # ✅ Correct
```

---

## 💡 Verify Everything Works

### Test MySQL Connection

```bash
# From terminal
mysql -u root restaurantdb

# You should see:
# mysql>

# Then run:
SELECT COUNT(*) FROM restaurants;

# Should show: 1 (one sample restaurant)
```

### Test Backend API

```bash
# Search endpoint
curl "http://localhost:4000/search/list?q=pizza"

# Should return restaurant data
```

### Test Frontend

Open: http://localhost:3000

You should see the Restaurant Finder app! 🎉

---

## 📋 MySQL Default Credentials

For most setups:
- **User:** root
- **Password:** (blank)
- **Host:** localhost
- **Port:** 3306

---

## 🔐 Change MySQL Password (Optional)

```bash
# Connect as root
mysql -u root

# Set new password
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newpassword';
FLUSH PRIVILEGES;
EXIT;

# Update .env file
DB_PASS=newpassword
```

---

## 🗄️ Backup Your Database

```bash
# Export to file
mysqldump -u root restaurantdb > backup.sql

# Restore from file
mysql -u root restaurantdb < backup.sql
```

---

## 📚 Useful MySQL Commands

```bash
# List all databases
SHOW DATABASES;

# Select database
USE restaurantdb;

# List all tables
SHOW TABLES;

# View table structure
DESCRIBE users;
DESCRIBE restaurants;

# Count records
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM restaurants;

# View all users
SELECT * FROM users;

# View restaurant sample data
SELECT * FROM restaurants LIMIT 1;
```

---

## 🚀 Production MySQL Setup

For production deployment:

### Option 1: Cloud MySQL (Recommended)
- **AWS RDS:** https://aws.amazon.com/rds/mysql/
- **Google Cloud SQL:** https://cloud.google.com/sql
- **DigitalOcean Managed Database:** https://www.digitalocean.com/products/managed-databases/
- **Heroku MySQL:** https://www.heroku.com/

### Option 2: Self-Hosted
- AWS EC2 with MySQL
- DigitalOcean Droplet with MySQL
- Linode VPS with MySQL

### Update .env for Production

```env
DB_HOST=your-rds-endpoint.amazonaws.com
DB_USER=admin
DB_PASS=your_strong_password
DB_NAME=restaurantdb
PORT=4000
```

---

## ✅ Checklist

- [ ] MySQL installed (XAMPP/WAMP/MAMP)
- [ ] MySQL server running
- [ ] Database `restaurantdb` created
- [ ] Schema loaded (users & restaurants tables)
- [ ] `server/.env` configured
- [ ] `npm install` in server folder
- [ ] `npm run dev` works
- [ ] Frontend can connect to backend
- [ ] Can search restaurants
- [ ] Can register/login

---

## 🎉 You're All Set!

Your MySQL-based Restaurant Finder is ready to run!

**Next command:**
```bash
cd server && npm run dev
```

**Questions?** Check the main `README.md` or `QUICK_START.md`

---

*Updated for MySQL on November 13, 2025*
