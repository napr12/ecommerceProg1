const Product = require("../models/Product");
const Cart = require("../models/Cart");
const { buildPaginationLinks } = require("../utils/pagination");

const listProducts = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 10;
    const page = Number(req.query.page) || 1;
    const query = {};
    if (req.query.category) query.category = req.query.category;
    if (req.query.title) query.title = req.query.title;

    const sort = req.query.sort || "createdAt:desc";
    const result = await Product.getPaginated({ limit, page, query, sort });
    const paginated = buildPaginationLinks("/products", {
      limit,
      page,
      query,
      sort,
      result,
    });

    res.render("products", {
      title: "Productos",
      products: paginated.payload,
      pagination: paginated,
      query: req.query,
      limit,
      layout: "main",
    });
  } catch (error) {
    next(error);
  }
};

const productDetail = async (req, res, next) => {
  try {
    const product = await Product.getByPid(req.params.pid);
    if (!product) {
      const error = new Error("Producto no encontrado");
      error.statusCode = 404;
      throw error;
    }

    res.render("productDetail", {
      title: product.title,
      product,
      layout: "main",
    });
  } catch (error) {
    next(error);
  }
};

const viewCart = async (req, res, next) => {
  try {
    const cart = await Cart.getByCid(req.params.cid, true);
    if (!cart) {
      const error = new Error("Carrito no encontrado");
      error.statusCode = 404;
      throw error;
    }

    res.render("cart", {
      title: "Carrito",
      cart,
      cartSubtitle: `#${cart._id}`,
      layout: "main",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { listProducts, productDetail, viewCart };
