const mongoose = require('mongoose');

let isConnected = false;
let isInMemoryFallback = false;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/docshield', {
      serverSelectionTimeoutMS: 3000,
    });
    isConnected = true;
    console.log(`[DOCSHIELD DB] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[DOCSHIELD DB] MongoDB connection failed (${error.message}). Activating memory fallback mode.`);
    isInMemoryFallback = true;
    isConnected = true;
  }
};

const getDbStatus = () => ({
  isConnected,
  isInMemoryFallback
});

module.exports = { connectDB, getDbStatus };
