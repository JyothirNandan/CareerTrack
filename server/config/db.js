const mongoose = require('mongoose');

function redactConnectionString(message) {
  return String(message || '').replace(/mongodb(\+srv)?:\/\/\S+/gi, 'mongodb://[redacted]');
}

async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri || !String(uri).trim()) {
    const error = new Error('MONGODB_URI is missing. Add it to server/.env.');
    error.code = 'MISSING_MONGODB_URI';
    throw error;
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(uri);
    return mongoose.connection;
  } catch (err) {
    const error = new Error(`MongoDB connection failed. ${redactConnectionString(err.message)}`);
    error.code = 'MONGODB_CONNECTION_FAILED';
    throw error;
  }
}

module.exports = connectDB;
