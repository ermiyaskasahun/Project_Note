/**
 * MongoDB connection via Mongoose.
 * Reads MONGODB_URI from .env (loaded in config/index.js).
 */
const mongoose = require("mongoose");
const config = require("../config");

async function connectDB() {
  if (!config.mongodbUri) {
    throw new Error("MONGODB_URI is missing. Copy .env.example to .env and set it.");
  }

  await mongoose.connect(config.mongodbUri);
  console.log("MongoDB connected");
}

module.exports = { connectDB, mongoose };
