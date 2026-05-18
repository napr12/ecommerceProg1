const { WebSocketServer } = require("ws");
const Product = require("../models/Product");
const { buildPaginationLinks } = require("../utils/pagination");

const WS_OPEN = 1;

const initWebSocket = (server) => {
  const wss = new WebSocketServer({ server });
  const clients = new Set();

  const send = (ws, message) => {
    if (ws.readyState === WS_OPEN) {
      ws.send(JSON.stringify(message));
    }
  };

  const broadcast = (message) => {
    const data = JSON.stringify(message);
    for (const client of clients) {
      if (client.readyState === WS_OPEN) {
        client.send(data);
      }
    }
  };

  const handleRequestProducts = async (ws, params = {}) => {
    try {
      const { limit, page, query, sort } = {
        limit: params.limit || 10,
        page: params.page || 1,
        query: params.query || {},
        sort: params.sort || "createdAt:desc",
      };
      const result = await Product.getPaginated({ limit, page, query, sort });
      const paginated = buildPaginationLinks("/api/products", {
        limit,
        page,
        query,
        sort,
        result,
      });
      send(ws, { type: "productsData", payload: { status: "success", ...paginated } });
    } catch (error) {
      send(ws, { type: "productsError", payload: { message: error.message } });
    }
  };

  wss.on("connection", (ws) => {
    clients.add(ws);
    console.log("Cliente WebSocket conectado");

    ws.on("message", async (raw) => {
      try {
        const message = JSON.parse(raw.toString());
        if (message.type === "requestProducts") {
          await handleRequestProducts(ws, message.payload);
        }
      } catch (error) {
        send(ws, { type: "productsError", payload: { message: "Mensaje inválido" } });
      }
    });

    ws.on("close", () => clients.delete(ws));
    ws.on("error", () => clients.delete(ws));
  });

  const broadcastProductsUpdated = () => {
    broadcast({ type: "productsUpdated" });
  };

  return { wss, broadcastProductsUpdated };
};

module.exports = { initWebSocket };
