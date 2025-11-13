# Restaurant Finder Backend

Express.js backend for the Restaurant Finder application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with your configuration (see `.env` template)

3. Set up PostgreSQL database:
```bash
psql -U postgres -d restaurantdb -f ../database/schema.sql
```

4. Run development server:
```bash
npm run dev
```

Server runs on http://localhost:4000

## API Endpoints

### Auth
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password with token

### Search
- `GET /search/suggest?q=query` - Get search suggestions
- `GET /search/list?q=query` - Get full restaurant list

## Dependencies

- **express** - Web framework
- **pg** - PostgreSQL client
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **nodemailer** - Email sending
- **cors** - CORS middleware
- **dotenv** - Environment variables
