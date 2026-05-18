const notFound = (req, res, next) => {
  const error = new Error(`Ruta no encontrada: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const wantsJson =
    req.originalUrl.startsWith("/api") ||
    req.headers.accept?.includes("application/json");

  if (wantsJson) {
    return res.status(statusCode).json({
      status: "error",
      message: err.message || "Error interno del servidor",
    });
  }

  res.status(statusCode).render("error", {
    title: "Error",
    message: err.message || "Error interno del servidor",
    layout: "main",
  });
};

module.exports = { notFound, errorHandler };
