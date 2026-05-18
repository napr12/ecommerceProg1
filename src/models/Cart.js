const mongoose = require("mongoose");
require("./Product");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const cartItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: { type: Number, required: true, min: 1, default: 1 },
  },
  { _id: false }
);

const cartSchema = new mongoose.Schema(
  {
    products: { type: [cartItemSchema], default: [] },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        ret.id = ret._id;
        return ret;
      },
    },
    toObject: { virtuals: true },
  }
);

cartSchema.virtual("id").get(function () {
  return this._id.toHexString();
});

cartSchema.statics.createEmpty = async function () {
  const doc = await this.create({ products: [] });
  return doc.toJSON();
};

cartSchema.statics.getByCid = async function (cid, populate = false) {
  if (!isValidId(cid)) return null;
  const query = this.findById(cid);
  if (populate) {
    query.populate({ path: "products.product", model: "Product" });
  }
  const doc = await query.lean();
  if (!doc) return null;
  return { ...doc, id: doc._id.toString() };
};

cartSchema.statics.addProduct = async function (cid, pid, quantity = 1) {
  if (!isValidId(cid) || !isValidId(pid)) return null;

  const Product = mongoose.model("Product");
  const productExists = await Product.exists({ _id: pid });
  if (!productExists) return { error: "PRODUCT_NOT_FOUND" };

  const cart = await this.findById(cid);
  if (!cart) return null;

  const item = cart.products.find((p) => p.product.toString() === pid);
  if (item) {
    item.quantity += quantity;
  } else {
    cart.products.push({ product: pid, quantity });
  }

  await cart.save();
  return this.getByCid(cid, true);
};

cartSchema.statics.removeProduct = async function (cid, pid) {
  if (!isValidId(cid)) return null;

  const doc = await this.findByIdAndUpdate(
    cid,
    { $pull: { products: { product: pid } } },
    { new: true }
  )
    .populate({ path: "products.product", model: "Product" })
    .lean();

  if (!doc) return null;
  return { ...doc, id: doc._id.toString() };
};

cartSchema.statics.replaceProducts = async function (cid, products) {
  if (!isValidId(cid)) return null;

  const doc = await this.findByIdAndUpdate(
    cid,
    { $set: { products } },
    { new: true, runValidators: true }
  )
    .populate({ path: "products.product", model: "Product" })
    .lean();

  if (!doc) return null;
  return { ...doc, id: doc._id.toString() };
};

cartSchema.statics.updateProductQuantity = async function (cid, pid, quantity) {
  if (!isValidId(cid)) return null;

  const doc = await this.findOneAndUpdate(
    { _id: cid, "products.product": pid },
    { $set: { "products.$.quantity": quantity } },
    { new: true }
  )
    .populate({ path: "products.product", model: "Product" })
    .lean();

  if (!doc) return null;
  return { ...doc, id: doc._id.toString() };
};

cartSchema.statics.clearCart = async function (cid) {
  if (!isValidId(cid)) return null;

  const doc = await this.findByIdAndUpdate(
    cid,
    { $set: { products: [] } },
    { new: true }
  ).lean();

  if (!doc) return null;
  return { ...doc, id: doc._id.toString() };
};

module.exports = mongoose.model("Cart", cartSchema, "carts");
