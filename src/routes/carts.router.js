const { Router } = require("express");
const {
  createCart,
  getCart,
  addProductToCart,
  removeProductFromCart,
  replaceCartProducts,
  updateProductQuantity,
  clearCart,
} = require("../controllers/carts.controller");

const router = Router();

router.post("/", createCart);
router.get("/:cid", getCart);
router.post("/:cid/products/:pid", addProductToCart);
router.put("/:cid/products/:pid", updateProductQuantity);
router.delete("/:cid/products/:pid", removeProductFromCart);
router.put("/:cid", replaceCartProducts);
router.delete("/:cid", clearCart);

module.exports = router;
