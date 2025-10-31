# 🚀 EduVerse Backend Setup Guide

## ✅ Step 1: Backend Setup Complete!

This guide covers the complete backend setup for EduVerse Learning Platform.

---

## 📦 Technology Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **Node.js** | Runtime environment | Latest LTS |
| **Express.js** | Web framework for API routes | 5.1.0 |
| **MongoDB** | NoSQL database | 8.x |
| **Mongoose** | MongoDB ODM | 8.19.2 |
| **CORS** | Cross-Origin Resource Sharing | 2.8.5 |
| **dotenv** | Environment variables | 17.2.3 |
| **bcryptjs** | Password hashing | 3.0.2 |
| **jsonwebtoken** | JWT authentication | 9.0.2 |
| **nodemon** | Auto-restart dev server | 3.1.10 |

---

## 📁 Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/             # Business logic (we'll create these next)
├── middleware/              # Custom middleware (auth, error handling)
├── models/                  # Mongoose schemas (User, Quiz, Score)
├── routes/                  # API routes
├── .env                     # Environment variables
├── .gitignore              # Git ignore file
├── package.json            # Dependencies
└── server.js               # Main server file
```

---

## 🔧 Environment Variables

File: `.env`

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/eduverse

# Authentication
JWT_SECRET=eduverse_super_secret_key_change_in_production_12345
JWT_EXPIRE=7d

# Frontend
CLIENT_URL=http://localhost:5174
```

---

## 🛠️ Installation & Setup

### 1. **Navigate to Backend Folder**
```bash
cd backend
```

### 2. **Install Dependencies** (Already Done ✅)
```bash
npm install
```

### 3. **Start MongoDB**

#### Option A: Local MongoDB
```bash
# Start MongoDB service
sudo systemctl start mongod

# Check status
sudo systemctl status mongod
```

#### Option B: MongoDB in Terminal
```bash
# Create data directory
mkdir -p ~/mongodb-data

# Start MongoDB
mongod --dbpath ~/mongodb-data --port 27017
```

#### Option C: MongoDB Atlas (Cloud)
1. Create free account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### 4. **Start Backend Server**

#### Development Mode (with auto-restart):
```bash
npm run dev
```

#### Production Mode:
```bash
npm start
```

---

## ✅ Verify Setup

### 1. **Check Server is Running**

Open browser and visit:
- **Main API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

### 2. **Expected Response**

```json
{
  "success": true,
  "message": "🎓 Welcome to EduVerse Backend API",
  "version": "1.0.0",
  "endpoints": {
    "health": "/api/health",
    "users": "/api/users",
    "quizzes": "/api/quizzes",
    "scores": "/api/scores"
  }
}
```

### 3. **Check MongoDB Connection**

Terminal should show:
```
✅ MongoDB Connected Successfully!
📦 Database: eduverse
🌐 Host: 127.0.0.1
⚡ Port: 27017
```

---

## 📡 Server Configuration

### **server.js** - Main Server File

**Key Features:**
- ✅ Express app initialization
- ✅ CORS enabled for frontend communication
- ✅ JSON body parsing
- ✅ MongoDB connection
- ✅ Request logging
- ✅ Error handling
- ✅ Graceful shutdown

**Middleware Stack:**
1. **CORS** - Allows frontend at `http://localhost:5174`
2. **Body Parser** - Parses JSON requests
3. **Logger** - Logs all API requests
4. **Error Handler** - Catches and formats errors

---

## 🔌 API Endpoints (Current)

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| GET | `/` | Welcome message | ✅ Working |
| GET | `/api/health` | Health check | ✅ Working |
| GET | `/api/users` | User routes | 🔜 Coming next |
| GET | `/api/quizzes` | Quiz routes | 🔜 Coming next |
| GET | `/api/scores` | Score routes | 🔜 Coming next |

---

## 🧪 Testing the Setup

### Test 1: Server Health Check
```bash
curl http://localhost:5000/api/health
```

### Test 2: Welcome Endpoint
```bash
curl http://localhost:5000/
```

### Test 3: 404 Handling
```bash
curl http://localhost:5000/api/nonexistent
```

---

## 🔍 Troubleshooting

### Problem 1: "Cannot connect to MongoDB"

**Solution:**
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod

# Or start manually
mongod --dbpath ~/mongodb-data --port 27017
```

### Problem 2: "Port 5000 is already in use"

**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or change PORT in .env file
PORT=5001
```

### Problem 3: "Module not found"

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 Next Steps

After completing Step 1, we'll create:

### **Step 2: Database Models**
- User model (authentication)
- Quiz model (questions, options, answers)
- Score model (user performance tracking)

### **Step 3: API Routes**
- User routes (register, login, profile)
- Quiz routes (CRUD operations)
- Score routes (save, fetch, leaderboard)

### **Step 4: Controllers**
- Business logic for each route
- Data validation
- Error handling

### **Step 5: Middleware**
- Authentication middleware (JWT)
- Error handling middleware
- Validation middleware

### **Step 6: Integration**
- Connect frontend to backend
- Test all APIs
- Deploy

---

## 🎯 Current Status

✅ **COMPLETED - Step 1:**
- [x] Node.js & Express setup
- [x] MongoDB connection
- [x] CORS configuration
- [x] Environment variables
- [x] Basic server structure
- [x] Error handling
- [x] Request logging

🔜 **NEXT - Step 2:**
- [ ] Create database models
- [ ] Set up Mongoose schemas
- [ ] Add validation

---

## 📚 Package.json Scripts

```json
{
  "scripts": {
    "start": "node server.js",          // Production mode
    "dev": "nodemon server.js",         // Development mode
    "test": "echo \"No tests yet\""     // Test placeholder
  }
}
```

---

## 🔐 Security Notes

- ⚠️ Change `JWT_SECRET` in production
- ⚠️ Never commit `.env` file
- ⚠️ Use strong passwords
- ⚠️ Enable MongoDB authentication in production
- ⚠️ Use HTTPS in production
- ⚠️ Add rate limiting
- ⚠️ Implement input validation

---

## 📖 Documentation

### Dependencies Explained:

**Production:**
- `express` - Web framework
- `mongoose` - MongoDB ORM
- `cors` - Enable cross-origin requests
- `dotenv` - Load environment variables
- `bcryptjs` - Hash passwords
- `jsonwebtoken` - Generate JWT tokens

**Development:**
- `nodemon` - Auto-restart on file changes

---

## 🎉 Success Criteria

Your backend is ready when you see:

```
==================================================
🚀 EDUVERSE BACKEND SERVER STARTED!
==================================================
📡 Server running on: http://localhost:5000
🌍 Environment: development
⏰ Started at: 3:45:23 PM
==================================================

✅ MongoDB Connected Successfully!
📦 Database: eduverse
🌐 Host: 127.0.0.1
```

---

**Step 1 Status: ✅ COMPLETE**

Ready to proceed to Step 2? Let me know! 🚀
