const Product = require("../models/Product");
const { buildPaginationLinks, parseListQuery } = require("../utils/pagination");

const emitProductsUpdate = (req) => {
  const broadcast = req.app.get("broadcastProductsUpdated");
  if (broadcast) broadcast();
};

const getProducts = async (req, res, next) => {
  try {
    const { limit, page, query, sort } = parseListQuery(req);
    const result = await Product.getPaginated({ limit, page, query, sort });
    const paginated = buildPaginationLinks("/api/products", {
      limit,
      page,
      query,
      sort,
      result,
    });

    res.json({
      status: "success",
      ...paginated,
    });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.getByPid(req.params.pid);
    if (!product) {
      return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    }
    res.json({ status: "success", payload: product });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const product = await Product.createOne(req.body);
    emitProductsUpdate(req);
    res.status(201).json({ status: "success", payload: product });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ status: "error", message: "El código del producto ya existe" });
    }
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.updateByPid(req.params.pid, req.body);
    if (!product) {
      return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    }
    emitProductsUpdate(req);
    res.json({ status: "success", payload: product });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.deleteByPid(req.params.pid);
    if (!product) {
      return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    }
    emitProductsUpdate(req);
    res.json({ status: "success", message: "Producto eliminado", payload: product });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
