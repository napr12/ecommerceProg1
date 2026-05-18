const { Router } = require("express");
const {
  listProducts,
  productDetail,
  viewCart,
} = require("../controllers/views.controller");

const router = Router();

router.get("/products", listProducts);
router.get("/products/:pid", productDetail);
router.get("/carts/:cid", viewCart);

module.exports = router;
