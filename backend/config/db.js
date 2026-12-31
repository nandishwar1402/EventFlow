

const mongoose = require("mongoose");
const dns = require("node:dns");

// Use public resolvers when the local DNS resolver cannot answer MongoDB SRV lookups.
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from the .env file");
    }

    console.log("Connecting to MongoDB Atlas...");

    const connection = await mongoose.connect(
      process.env.MONGO_URI,
      {
        serverSelectionTimeoutMS: 15000,
      }
    );

    console.log("-----------------------------------");
    console.log("       MONGODB CONNECTED");
    console.log("-----------------------------------");
    console.log(`Database Host: ${connection.connection.host}`);
    console.log(`Database Name: ${connection.connection.name}`);
    console.log("-----------------------------------");

    return connection;
  } catch (error) {
    console.error("-----------------------------------");
    console.error("    MONGODB CONNECTION FAILED");
    console.error("-----------------------------------");
    console.error("Error:", error.message);
    console.error("-----------------------------------");

    throw error;
  }
};

module.exports = connectDB;
