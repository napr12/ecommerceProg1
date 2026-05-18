const mongoose = require("mongoose");

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ecommerce";

let connectionPromise = null;

const connectDB = async () => {
  if (connectionPromise) return connectionPromise;

  connectionPromise = (async () => {
    const safeUri = MONGODB_URI.replace(/:([^:@/]+)@/, ":****@");
    console.log("Conectando a MongoDB:", safeUri);
    await mongoose.connect(MONGODB_URI, { dbName: "ecommerce" });
    console.log("MongoDB conectado:", mongoose.connection.name);
  })();

  return connectionPromise;
};

module.exports = { connectDB };
