const { engine } = require("express-handlebars");
const path = require("path");

const configureHandlebars = (app) => {
  app.engine(
    "handlebars",
    engine({
      layoutsDir: path.join(__dirname, "../views/layouts"),
      partialsDir: path.join(__dirname, "../views/partials"),
      defaultLayout: "main",
      helpers: {
        eq: (a, b) => a === b,
        json: (context) => JSON.stringify(context),
        multiply: (a, b) => Number(a) * Number(b),
        first: (arr) => (Array.isArray(arr) && arr.length ? arr[0] : null),
        productId: (item) => {
          if (!item) return "";
          const id = item._id ?? item.id;
          return id?.toString ? id.toString() : String(id);
        },
        encode: (value) => encodeURIComponent(value ?? ""),
        formatPrice: (value) =>
          new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: "ARS",
          }).format(value ?? 0),
      },
    })
  );

  app.set("view engine", "handlebars");
  app.set("views", path.join(__dirname, "../views"));
};

module.exports = { configureHandlebars };
