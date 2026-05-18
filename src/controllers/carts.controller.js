const Cart = require("../models/Cart");

const createCart = async (req, res, next) => {
  try {
    const cart = await Cart.createEmpty();
    res.status(201).json({ status: "success", payload: cart });
  } catch (error) {
    next(error);
  }
};

const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.getByCid(req.params.cid, true);
    if (!cart) {
      return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
    }
    res.json({ status: "success", payload: cart });
  } catch (error) {
    next(error);
  }
};

const addProductToCart = async (req, res, next) => {
  try {
    const quantity = Number(req.body.quantity) || 1;
    const result = await Cart.addProduct(req.params.cid, req.params.pid, quantity);

    if (!result) {
      return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
    }
    if (result.error === "PRODUCT_NOT_FOUND") {
      return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    }

    res.json({ status: "success", payload: result });
  } catch (error) {
    next(error);
  }
};

const removeProductFromCart = async (req, res, next) => {
  try {
    const cart = await Cart.removeProduct(req.params.cid, req.params.pid);
    if (!cart) {
      return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
    }
    res.json({ status: "success", payload: cart });
  } catch (error) {
    next(error);
  }
};

const replaceCartProducts = async (req, res, next) => {
  try {
    const { products } = req.body;
    if (!Array.isArray(products)) {
      return res.status(400).json({
        status: "error",
        message: "Se requiere un arreglo products en el body",
      });
    }

    const cart = await Cart.replaceProducts(req.params.cid, products);
    if (!cart) {
      return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
    }
    res.json({ status: "success", payload: cart });
  } catch (error) {
    next(error);
  }
};

const updateProductQuantity = async (req, res, next) => {
  try {
    const quantity = Number(req.body.quantity);
    if (!quantity || quantity < 1) {
      return res.status(400).json({
        status: "error",
        message: "quantity debe ser un número mayor a 0",
      });
    }

    const cart = await Cart.updateProductQuantity(
      req.params.cid,
      req.params.pid,
      quantity
    );
    if (!cart) {
      return res.status(404).json({
        status: "error",
        message: "Carrito o producto no encontrado en el carrito",
      });
    }
    res.json({ status: "success", payload: cart });
  } catch (error) {
    next(error);
  }
};

const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.clearCart(req.params.cid);
    if (!cart) {
      return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
    }
    res.json({ status: "success", payload: cart });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCart,
  getCart,
  addProductToCart,
  removeProductFromCart,
  replaceCartProducts,
  updateProductQuantity,
  clearCart,
};
