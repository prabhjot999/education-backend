// ========================================
// EDUVERSE BACKEND - MAIN SERVER FILE
// ========================================

// Load environment variables
require('dotenv').config();

// Import dependencies
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Initialize Express app
const app = express();

// ========================================
// MIDDLEWARE SETUP
// ========================================

// 1. CORS - Allow frontend to communicate with backend
app.use(cors({
  origin: process.env.CLIENT_URL || ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

// 2. Body Parser - Parse JSON request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Request Logger (simple)
app.use((req, res, next) => {
  console.log(`📝 ${req.method} ${req.path} - ${new Date().toLocaleTimeString()}`);
  next();
});

// ========================================
// DATABASE CONNECTION
// ========================================

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('✅ MongoDB Connected Successfully!');
    console.log(`📦 Database: ${conn.connection.name}`);
    console.log(`🌐 Host: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    console.error('💡 Make sure MongoDB is running!');
    process.exit(1);
  }
};

// Connect to database
connectDB();

// ========================================
// API ROUTES
// ========================================

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '✅ EduVerse Backend is running!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Import routes
const authRoutes = require('./routes/authRoutes')
const practiceRoutes = require('./routes/practiceRoutes')
const quizRoutes = require('./routes/quizRoutes')
const scoreRoutes = require('./routes/scoreRoutes')
const contactRoutes = require('./routes/contactRoutes')

// Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🎓 Welcome to Eduverse API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth',
      practice: '/api/practice',
      quizzes: '/api/quizzes',
      scores: '/api/scores',
      contact: '/api/contact'
    }
  })
})

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/practice', practiceRoutes)
app.use('/api/quizzes', quizRoutes)
app.use('/api/scores', scoreRoutes)
app.use('/api/contact', contactRoutes)

// Import route files (we'll create these next)
// const userRoutes = require('./routes/userRoutes');
// const quizRoutes = require('./routes/quizRoutes');
// const scoreRoutes = require('./routes/scoreRoutes');

// Use routes
// app.use('/api/users', userRoutes);
// app.use('/api/quizzes', quizRoutes);
// app.use('/api/scores', scoreRoutes);

// ========================================
// ERROR HANDLING
// ========================================

// 404 Handler - Route not found
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `❌ Route ${req.method} ${req.path} not found`
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// ========================================
// START SERVER
// ========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('\n' + '='.repeat(50));
  console.log('🚀 EDUVERSE BACKEND SERVER STARTED!');
  console.log('='.repeat(50));
  console.log(`📡 Server running on: http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
  console.log(`⏰ Started at: ${new Date().toLocaleTimeString()}`);
  console.log('='.repeat(50) + '\n');
});

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⚠️  Shutting down server...');
  await mongoose.connection.close();
  console.log('✅ MongoDB connection closed');
  process.exit(0);
});
