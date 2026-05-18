const validateProductBody = (req, res, next) => {
  const { title, code, price, stock } = req.body;

  if (!title || !code || price === undefined || stock === undefined) {
    return res.status(400).json({
      status: "error",
      message: "Campos requeridos: title, code, price, stock",
    });
  }

  if (Number(price) < 0 || Number(stock) < 0) {
    return res.status(400).json({
      status: "error",
      message: "price y stock deben ser valores no negativos",
    });
  }

  next();
};

module.exports = { validateProductBody };
