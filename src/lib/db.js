const mongoose = require("mongoose");

let isConnected = false;

const Mongo_Connect = async () => {
  try {
    if (isConnected) {
      return;
    }

    const db = await mongoose.connect(process.env.MONGO_URL);

    isConnected = db.connection.readyState === 1;

    if (isConnected) {
      console.log("✅ MongoDB connected");
    }
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw error;
  }
};

module.exports = Mongo_Connect;
