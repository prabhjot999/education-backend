// ========================================
// DATABASE CONFIGURATION
// ========================================

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // MongoDB connection options (removed deprecated options)
    const options = {
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    };

    // Connect to MongoDB
    const conn = await mongoose.connect(process.env.MONGODB_URI, options);

    console.log('✅ MongoDB Connected Successfully!');
    console.log(`📦 Database: ${conn.connection.name}`);
    console.log(`🌐 Host: ${conn.connection.host}`);
    console.log(`⚡ Port: ${conn.connection.port}`);

    // Connection event handlers
    mongoose.connection.on('connected', () => {
      console.log('🔗 Mongoose connected to MongoDB');
    });

    mongoose.connection.on('error', (err) => {
      console.error('❌ Mongoose connection error:', err.message);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('🔌 Mongoose disconnected from MongoDB');
    });

    return conn;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    console.error('\n💡 Troubleshooting Tips:');
    console.error('   1. Make sure MongoDB is installed');
    console.error('   2. Check if MongoDB service is running');
    console.error('   3. Verify MONGODB_URI in .env file');
    console.error('   4. Check if port 27017 is available\n');
    process.exit(1);
  }
};

module.exports = connectDB;
