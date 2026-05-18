const fs = require("fs/promises");
const path = require("path");

class FileManager {
  constructor(filePath) {
    this.filePath = path.resolve(filePath);
  }

  async #ensureFile() {
    try {
      await fs.access(this.filePath);
    } catch {
      await fs.mkdir(path.dirname(this.filePath), { recursive: true });
      await fs.writeFile(this.filePath, JSON.stringify([], null, 2), "utf-8");
    }
  }

  async readAll() {
    await this.#ensureFile();
    const data = await fs.readFile(this.filePath, "utf-8");
    return JSON.parse(data);
  }

  async writeAll(data) {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.writeFile(this.filePath, JSON.stringify(data, null, 2), "utf-8");
  }
}

module.exports = FileManager;
