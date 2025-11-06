# Quick Start Guide

## Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)

## Step-by-Step Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/daily-routine-visualizer
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d
NODE_ENV=development
```

Seed database:
```bash
npm run seed
```

Start server:
```bash
npm run dev
```

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Start dev server:
```bash
npm run dev
```

### 3. Access Application

Open http://localhost:3000

Login with:
- Email: `user1@example.com`
- Password: `password123`

Or admin:
- Email: `admin@example.com`
- Password: `password123`

## Troubleshooting

**MongoDB not running?**
- Start MongoDB: `mongod` (or use MongoDB Atlas)
- Update `MONGODB_URI` in `.env`

**Port already in use?**
- Change `PORT` in backend `.env`
- Update `VITE_API_URL` in frontend `.env`

**CORS errors?**
- Ensure backend is running on port 5000
- Check frontend proxy settings in `vite.config.js`

