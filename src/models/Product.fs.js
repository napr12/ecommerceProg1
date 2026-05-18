const { randomUUID } = require("crypto");
const FileManager = require("./fileManager");

const manager = new FileManager("data/products.json");

class ProductFs {
  static async getPaginated({ limit = 10, page = 1, query = {}, sort = {} } = {}) {
    let products = await manager.readAll();

    if (query && Object.keys(query).length > 0) {
      products = products.filter((p) =>
        Object.entries(query).every(([key, value]) => {
          if (p[key] === undefined) return false;
          if (typeof p[key] === "string") {
            return String(p[key]).toLowerCase().includes(String(value).toLowerCase());
          }
          return String(p[key]) === String(value);
        })
      );
    }

    const sortKeys = Object.keys(sort);
    if (sortKeys.length > 0) {
      products.sort((a, b) => {
        for (const key of sortKeys) {
          const dir = sort[key] === -1 || sort[key] === "desc" ? -1 : 1;
          if (a[key] < b[key]) return -1 * dir;
          if (a[key] > b[key]) return 1 * dir;
        }
        return 0;
      });
    }

    const totalDocs = products.length;
    const totalPages = Math.max(1, Math.ceil(totalDocs / limit)) || 1;
    const currentPage = Math.min(Math.max(page, 1), totalPages);
    const start = (currentPage - 1) * limit;
    const payload = products.slice(start, start + limit);

    const hasPrevPage = currentPage > 1;
    const hasNextPage = currentPage < totalPages;

    return {
      payload,
      totalPages: totalDocs === 0 ? 0 : totalPages,
      page: currentPage,
      prevPage: hasPrevPage ? currentPage - 1 : null,
      nextPage: hasNextPage ? currentPage + 1 : null,
      hasPrevPage,
      hasNextPage,
    };
  }

  static async getByPid(pid) {
    const products = await manager.readAll();
    return products.find((p) => p.id === pid) || null;
  }

  static async createOne(data) {
    const products = await manager.readAll();
    const product = {
      id: randomUUID(),
      title: data.title,
      description: data.description ?? "",
      code: data.code,
      price: Number(data.price),
      status: data.status !== undefined ? Boolean(data.status) : true,
      stock: Number(data.stock ?? 0),
      category: data.category ?? "general",
      thumbnails: data.thumbnails ?? [],
    };
    products.push(product);
    await manager.writeAll(products);
    return product;
  }

  static async updateByPid(pid, data) {
    const products = await manager.readAll();
    const index = products.findIndex((p) => p.id === pid);
    if (index === -1) return null;

    const { id: _id, ...updates } = data;
    products[index] = { ...products[index], ...updates, id: pid };
    await manager.writeAll(products);
    return products[index];
  }

  static async deleteByPid(pid) {
    const products = await manager.readAll();
    const index = products.findIndex((p) => p.id === pid);
    if (index === -1) return null;
    const [removed] = products.splice(index, 1);
    await manager.writeAll(products);
    return removed;
  }
}

module.exports = ProductFs;
