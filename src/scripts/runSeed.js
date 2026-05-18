require("dotenv").config();

const Product = require("../models/Product");
const { connectDB } = require("../config/db");
const { SAMPLE_PRODUCTS } = require("./seed");

const run = async () => {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(SAMPLE_PRODUCTS);
  console.log(`Seed forzado: ${SAMPLE_PRODUCTS.length} productos cargados.`);
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
