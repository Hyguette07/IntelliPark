const mongoose = require("mongoose");
const logger = require("../utils/logger");

async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is not defined");
  }

  await mongoose.connect(mongoUri);
  logger.info("MongoDB connected successfully");
}

module.exports = connectDatabase;
