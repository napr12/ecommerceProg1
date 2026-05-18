const mongoose = require("mongoose");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const buildSort = (sortParam) => {
  if (!sortParam) return { createdAt: -1 };
  if (typeof sortParam === "string") {
    const sort = {};
    for (const part of sortParam.split(",")) {
      const [field, order] = part.trim().split(":");
      if (field) sort[field] = order === "desc" ? -1 : 1;
    }
    return Object.keys(sort).length ? sort : { createdAt: -1 };
  }
  return sortParam;
};

const buildFilter = (query) => {
  if (!query || typeof query !== "object") return {};
  const filter = {};
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === "") continue;
    if (key === "title" || key === "description" || key === "category") {
      filter[key] = { $regex: value, $options: "i" };
    } else {
      filter[key] = value;
    }
  }
  return filter;
};

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    code: { type: String, required: true, unique: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    status: { type: Boolean, default: true },
    stock: { type: Number, required: true, min: 0, default: 0 },
    category: { type: String, default: "general", trim: true },
    thumbnails: { type: [String], default: [] },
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

productSchema.virtual("id").get(function () {
  return this._id.toHexString();
});

productSchema.statics.getPaginated = async function ({
  limit = 10,
  page = 1,
  query = {},
  sort = {},
} = {}) {
  const filter = buildFilter(query);
  const sortObj = buildSort(sort);
  const safeLimit = Math.max(1, Number(limit) || 10);
  const safePage = Math.max(1, Number(page) || 1);
  const skip = (safePage - 1) * safeLimit;

  const [totalDocs, docs] = await Promise.all([
    this.countDocuments(filter),
    this.find(filter).sort(sortObj).skip(skip).limit(safeLimit).lean(),
  ]);

  const totalPages = totalDocs === 0 ? 0 : Math.ceil(totalDocs / safeLimit);
  const currentPage =
    totalPages === 0 ? 1 : Math.min(safePage, Math.max(totalPages, 1));
  const hasPrevPage = currentPage > 1;
  const hasNextPage = currentPage < totalPages;

  return {
    payload: docs.map((d) => ({ ...d, id: d._id.toString() })),
    totalPages,
    page: currentPage,
    prevPage: hasPrevPage ? currentPage - 1 : null,
    nextPage: hasNextPage ? currentPage + 1 : null,
    hasPrevPage,
    hasNextPage,
  };
};

productSchema.statics.getByPid = async function (pid) {
  if (!isValidId(pid)) return null;
  const doc = await this.findById(pid).lean();
  if (!doc) return null;
  return { ...doc, id: doc._id.toString() };
};

productSchema.statics.createOne = async function (data) {
  const doc = await this.create({
    title: data.title,
    description: data.description,
    code: data.code,
    price: data.price,
    status: data.status,
    stock: data.stock,
    category: data.category,
    thumbnails: data.thumbnails,
  });
  return doc.toJSON();
};

productSchema.statics.updateByPid = async function (pid, data) {
  if (!isValidId(pid)) return null;
  const { _id, id, ...updates } = data;
  const doc = await this.findByIdAndUpdate(pid, { $set: updates }, {
    new: true,
    runValidators: true,
  }).lean();
  if (!doc) return null;
  return { ...doc, id: doc._id.toString() };
};

productSchema.statics.deleteByPid = async function (pid) {
  if (!isValidId(pid)) return null;
  const doc = await this.findByIdAndDelete(pid).lean();
  if (!doc) return null;
  return { ...doc, id: doc._id.toString() };
};

module.exports = mongoose.model("Product", productSchema, "products");
