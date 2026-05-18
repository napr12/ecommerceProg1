# E-commerce — Node.js, Express y MongoDB

Proyecto de e-commerce con API REST, vistas Handlebars, WebSockets (`ws`) y MongoDB Atlas.

**Autor:** [napr12](https://github.com/napr12)

## Requisitos

- Node.js 18+
- MongoDB (local o Atlas)

## Instalación

```bash
npm install
cp .env.example .env   # configurar MONGODB_URI
npm start
```

Servidor: **http://localhost:8080**

## Variables de entorno

| Variable       | Descripción                          |
|----------------|--------------------------------------|
| `MONGODB_URI`  | URI de conexión MongoDB              |
| `PORT`         | Puerto (default `8080`)              |

## Estructura del proyecto

```
api/                 # Entrada serverless (Vercel)
src/
  config/            # DB, Handlebars, WebSocket
  controllers/
  middlewares/
  models/            # Product, Cart (+ .fs referencia)
  public/            # CSS y JavaScript del front
  routes/
  scripts/           # Seed de datos de prueba
  utils/
  views/
    layouts/
    partials/
  createApp.js       # Factory de Express
  server.js          # Arranque local (HTTP + WS)
data/                # JSON para capa FileSystem (referencia)
```

## Datos de prueba (seed)

Al iniciar, si la colección `products` está vacía se cargan **10 productos** de ejemplo automáticamente.

Forzar recarga del seed:

```bash
npm run seed
```

## Carrito automático

El carrito se crea solo en el navegador (localStorage) la primera vez que el usuario visita el sitio. No hace falta crearlo manualmente: al agregar un producto se usa o genera un carrito vía API.

## API

Ver colección de ejemplo en los cURL del README o usar Postman con `http://localhost:8080/api/products` y `/api/carts`.

## Deploy en Vercel

1. Subir el repo a GitHub.
2. Importar en [Vercel](https://vercel.com) y agregar variable `MONGODB_URI`.
3. En Atlas, permitir acceso desde `0.0.0.0/0` o IPs de Vercel.

> **Nota:** En Vercel el tiempo real por WebSocket no está disponible (limitación serverless). El catálogo y la API funcionan con normalidad; la actualización en vivo solo aplica en entorno local con `npm start`.

```bash
npx vercel --prod
```

## WebSockets (local)

Con `npm start`, los cambios en productos por API emiten `productsUpdated` y la vista `/products` se actualiza sin recargar.
