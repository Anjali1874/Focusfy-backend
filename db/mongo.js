const mongoose = require('mongoose');

async function connect(uri) {
  if (!uri) throw new Error('MONGODB_URI not provided');
  await mongoose.connect(uri, { dbName: process.env.MONGO_DB_NAME || undefined });
  console.log('Connected to MongoDB');
}

module.exports = { connect, mongoose };
