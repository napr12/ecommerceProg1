const express = require("express");
const path = require("path");
const { connectDB } = require("./config/db");
const { configureHandlebars } = require("./config/handlebars");
const { seedDatabase } = require("./scripts/seed");
const productsRouter = require("./routes/products.router");
const cartsRouter = require("./routes/carts.router");
const viewsRouter = require("./routes/views.router");
const { notFound, errorHandler } = require("./middlewares/errorHandler");

let appInstance = null;

const createApp = async () => {
  if (appInstance) return appInstance;

  await connectDB();
  await seedDatabase();

  const app = express();

  configureHandlebars(app);

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(express.static(path.join(__dirname, "public")));

  app.use("/api/products", productsRouter);
  app.use("/api/carts", cartsRouter);
  app.use("/", viewsRouter);

  app.get("/", (_req, res) => res.redirect("/products"));
  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.use(notFound);
  app.use(errorHandler);

  appInstance = app;
  return app;
};

module.exports = { createApp };
