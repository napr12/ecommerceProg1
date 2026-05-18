require("dotenv").config();

const http = require("http");
const { createApp } = require("./createApp");
const { initWebSocket } = require("./config/websocket");

require("./models/Product");
require("./models/Cart");

const PORT = process.env.PORT || 8080;

const start = async () => {
  const app = await createApp();
  const server = http.createServer(app);
  const { broadcastProductsUpdated } = initWebSocket(server);

  app.set("broadcastProductsUpdated", broadcastProductsUpdated);

  server.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
};

start().catch((err) => {
  console.error("Error al iniciar la aplicación:", err);
  process.exit(1);
});
