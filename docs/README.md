# Restaurant Finder - Complete Project

A full-stack web application for searching restaurants with authentication, real-time suggestions, and image-based search using TensorFlow's MobileNet.

## 🎯 Features

✅ **User Authentication**
- Registration and Login
- Password reset via email
- JWT token-based security

✅ **Restaurant Search**
- Text-based search (restaurant name, cuisine, city)
- Real-time search suggestions
- Full restaurant details display
- Image-based search using MobileNet AI

✅ **Modern UI**
- Responsive design
- Grid-based restaurant cards
- Hover effects and smooth transitions

## 📁 Project Structure

```
restaurant-finder-project/
├── server/                  # Node.js + Express backend
│   ├── src/
│   │   ├── server.js       # Main server file
│   │   ├── db.js           # PostgreSQL connection
│   │   ├── routes/
│   │   │   ├── auth.js     # Auth endpoints
│   │   │   └── search.js   # Search endpoints
│   │   └── controllers/
│   │       └── authController.js
│   ├── package.json
│   ├── .env
│   └── README.md
│
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── ForgotPassword.js
│   │   │   └── SearchPage.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── .env
│
└── database/
    └── schema.sql          # PostgreSQL schema & sample data
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ and npm
- PostgreSQL 12+
- Git

### 1. Database Setup

```bash
# Create PostgreSQL database
createdb restaurantdb

# Run schema
psql restaurantdb -f database/schema.sql
```

### 2. Backend Setup

```bash
cd server
npm install

# Create .env file and update with your settings
# DATABASE_URL=postgres://user:pass@localhost:5432/restaurantdb
# JWT_SECRET=your_secret_key
# PORT=4000

npm run dev
# Server runs on http://localhost:4000
```

### 3. Frontend Setup

```bash
cd client
npm install

# Create .env file
# REACT_APP_API_URL=http://localhost:4000

npm start
# Client runs on http://localhost:3000
```

## 📡 API Endpoints

### Authentication
```
POST   /auth/register              Register new user
POST   /auth/login                 Login user
POST   /auth/forgot-password       Request password reset
POST   /auth/reset-password        Reset password with token
```

### Search
```
GET    /search/suggest?q=query     Get search suggestions (8 results)
GET    /search/list?q=query        Get full search results
```

## 🔑 Environment Variables

### server/.env
```
DATABASE_URL=postgres://user:pass@localhost:5432/restaurantdb
JWT_SECRET=your_secret_key
PORT=4000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
EMAIL_FROM=Restaurant App <your_email@gmail.com>
FRONTEND_URL=http://localhost:3000
```

### client/.env
```
REACT_APP_API_URL=http://localhost:4000
```

## 📦 Tech Stack

### Backend
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Nodemailer** - Email sending

### Frontend
- **React 18** - UI library
- **React Router** - Navigation
- **TensorFlow.js** - ML library
- **MobileNet** - Image classification

## 🎓 Usage Examples

### Register
```bash
curl -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Search
```bash
curl "http://localhost:4000/search/list?q=pizza"
curl "http://localhost:4000/search/suggest?q=ital"
```

## 🐳 Docker Deployment (Optional)

Coming soon: Docker & Docker Compose configuration for easy deployment.

## 📝 License

MIT License - feel free to use this project for learning and development.

## 🤝 Contributing

Contributions are welcome! Feel free to fork and submit pull requests.

## 📧 Support

For issues or questions, please create an issue in the repository.

---

**Happy Coding! 🍽️**
