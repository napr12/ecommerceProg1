const { randomUUID } = require("crypto");
const FileManager = require("./fileManager");

const manager = new FileManager("data/carts.json");

class CartFs {
  static async createEmpty() {
    const carts = await manager.readAll();
    const cart = { id: randomUUID(), products: [] };
    carts.push(cart);
    await manager.writeAll(carts);
    return cart;
  }

  static async getByCid(cid) {
    const carts = await manager.readAll();
    return carts.find((c) => c.id === cid) || null;
  }

  static async addProduct(cid, pid, quantity = 1) {
    const carts = await manager.readAll();
    const cart = carts.find((c) => c.id === cid);
    if (!cart) return null;

    const item = cart.products.find((p) => p.product === pid);
    if (item) {
      item.quantity += quantity;
    } else {
      cart.products.push({ product: pid, quantity });
    }

    await manager.writeAll(carts);
    return cart;
  }

  static async removeProduct(cid, pid) {
    const carts = await manager.readAll();
    const cart = carts.find((c) => c.id === cid);
    if (!cart) return null;

    cart.products = cart.products.filter((p) => p.product !== pid);
    await manager.writeAll(carts);
    return cart;
  }

  static async replaceProducts(cid, products) {
    const carts = await manager.readAll();
    const cart = carts.find((c) => c.id === cid);
    if (!cart) return null;

    cart.products = products;
    await manager.writeAll(carts);
    return cart;
  }

  static async updateProductQuantity(cid, pid, quantity) {
    const carts = await manager.readAll();
    const cart = carts.find((c) => c.id === cid);
    if (!cart) return null;

    const item = cart.products.find((p) => p.product === pid);
    if (!item) return null;

    item.quantity = quantity;
    await manager.writeAll(carts);
    return cart;
  }

  static async clearCart(cid) {
    const carts = await manager.readAll();
    const cart = carts.find((c) => c.id === cid);
    if (!cart) return null;

    cart.products = [];
    await manager.writeAll(carts);
    return cart;
  }
}

module.exports = CartFs;
