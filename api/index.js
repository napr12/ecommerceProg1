require("dotenv").config();

require("../src/models/Product");
require("../src/models/Cart");

const { createApp } = require("../src/createApp");

let app;

module.exports = async (req, res) => {
  if (!app) {
    app = await createApp();
  }
  return app(req, res);
};
