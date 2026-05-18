const Product = require("../models/Product");

const SAMPLE_PRODUCTS = [
  {
    title: "Auriculares Bluetooth Pro",
    description: "Cancelación de ruido activa, 30 h de batería y estuche de carga USB-C.",
    code: "AUD-001",
    price: 89999,
    status: true,
    stock: 25,
    category: "audio",
    thumbnails: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"],
  },
  {
    title: "Notebook Ultraliviana 14\"",
    description: "Intel i5, 16 GB RAM, SSD 512 GB. Ideal para estudio y trabajo remoto.",
    code: "NOTE-002",
    price: 749999,
    status: true,
    stock: 8,
    category: "computación",
    thumbnails: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"],
  },
  {
    title: "Teclado Mecánico RGB",
    description: "Switches red, layout español latino y reposamuñecas magnético.",
    code: "TEC-003",
    price: 54999,
    status: true,
    stock: 40,
    category: "periféricos",
    thumbnails: ["https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400"],
  },
  {
    title: "Mouse Inalámbrico Ergo",
    description: "Diseño vertical, 6 botones programables y sensor de 4000 DPI.",
    code: "MOU-004",
    price: 32999,
    status: true,
    stock: 35,
    category: "periféricos",
    thumbnails: ["https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400"],
  },
  {
    title: "Monitor 27\" QHD",
    description: "Panel IPS, 75 Hz, FreeSync y montaje VESA incluido.",
    code: "MON-005",
    price: 289999,
    status: true,
    stock: 12,
    category: "computación",
    thumbnails: ["https://images.unsplash.com/photo-1527443220154-c4a3942d3acf?w=400"],
  },
  {
    title: "Smartwatch Sport",
    description: "GPS integrado, resistencia al agua 5 ATM y métricas de sueño.",
    code: "WAT-006",
    price: 119999,
    status: true,
    stock: 20,
    category: "wearables",
    thumbnails: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"],
  },
  {
    title: "Parlante Portátil",
    description: "Sonido 360°, Bluetooth 5.3 y batería de 12 horas.",
    code: "SPK-007",
    price: 45999,
    status: true,
    stock: 30,
    category: "audio",
    thumbnails: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400"],
  },
  {
    title: "Webcam Full HD",
    description: "1080p 60 fps, micrófono dual y tapa de privacidad.",
    code: "CAM-008",
    price: 38999,
    status: true,
    stock: 18,
    category: "periféricos",
    thumbnails: ["https://images.unsplash.com/photo-1587826080696-93bb33c8c614?w=400"],
  },
  {
    title: "Silla Gamer Reclinable",
    description: "Apoya cabeza ajustable, soporte lumbar y base de acero.",
    code: "CHR-009",
    price: 199999,
    status: true,
    stock: 6,
    category: "hogar",
    thumbnails: ["https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400"],
  },
  {
    title: "Tablet 10\" WiFi",
    description: "Pantalla IPS, 64 GB expandible y lápiz óptico incluido.",
    code: "TAB-010",
    price: 159999,
    status: true,
    stock: 15,
    category: "computación",
    thumbnails: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400"],
  },
];

const seedDatabase = async () => {
  const count = await Product.countDocuments();
  if (count > 0) {
    console.log(`Base de datos ya tiene ${count} productos. Seed omitido.`);
    return;
  }

  await Product.insertMany(SAMPLE_PRODUCTS);
  console.log(`Seed completado: ${SAMPLE_PRODUCTS.length} productos cargados.`);
};

module.exports = { seedDatabase, SAMPLE_PRODUCTS };
