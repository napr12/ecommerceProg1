const grid = document.getElementById("products-grid");
const badge = document.getElementById("live-badge");

if (!grid) {
  /* No estamos en la página de productos */
} else {
  const wsProtocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  let ws;

  const formatPrice = (value) =>
    new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(value);

  const getQueryParams = () => {
    const params = new URLSearchParams(window.location.search);
    return {
      limit: Number(params.get("limit")) || 10,
      page: Number(params.get("page")) || 1,
      query: {
        ...(params.get("title") ? { title: params.get("title") } : {}),
        ...(params.get("category") ? { category: params.get("category") } : {}),
      },
      sort: params.get("sort") || "createdAt:desc",
    };
  };

  const renderProducts = (data) => {
    if (!data.payload) return;

    if (!data.payload.length) {
      grid.innerHTML = '<p class="empty">No hay productos para mostrar.</p>';
      return;
    }

    grid.innerHTML = data.payload
      .map((p) => {
        const id = p._id || p.id;
        const thumb = p.thumbnails?.[0]
          ? `<img src="${p.thumbnails[0]}" alt="${p.title}" />`
          : '<div class="placeholder-img">Sin imagen</div>';
        return `
        <article class="product-card updated" data-id="${id}">
          ${thumb}
          <div class="product-card-body">
            <h2><a href="/products/${id}">${p.title}</a></h2>
            <p class="category">${p.category || ""}</p>
            <p class="price">${formatPrice(p.price)}</p>
            <p class="stock">Stock: ${p.stock}</p>
            <a class="btn" href="/products/${id}">Ver detalle</a>
          </div>
        </article>
      `;
      })
      .join("");
  };

  const requestProducts = () => {
    if (ws?.readyState === WebSocket.OPEN) {
      ws.send(
        JSON.stringify({
          type: "requestProducts",
          payload: getQueryParams(),
        })
      );
    }
  };

  try {
    ws = new WebSocket(`${wsProtocol}//${window.location.host}`);

    ws.addEventListener("open", () => {
      if (badge) badge.hidden = false;
      requestProducts();
    });

    ws.addEventListener("message", (event) => {
      try {
        const message = JSON.parse(event.data);
        switch (message.type) {
          case "productsUpdated":
            requestProducts();
            break;
          case "productsData":
            renderProducts(message.payload);
            break;
          default:
            break;
        }
      } catch {
        /* ignorar */
      }
    });

    ws.addEventListener("close", () => {
      if (badge) badge.hidden = true;
    });

    ws.addEventListener("error", () => {
      if (badge) badge.hidden = true;
    });
  } catch {
    if (badge) badge.hidden = true;
  }
}
