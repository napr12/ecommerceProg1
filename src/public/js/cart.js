const CART_STORAGE_KEY = "ecommerce_cart_id";

const getStoredCartId = () => localStorage.getItem(CART_STORAGE_KEY);

const setStoredCartId = (id) => {
  localStorage.setItem(CART_STORAGE_KEY, id);
  updateNavCartLink();
};

const updateNavCartLink = () => {
  const link = document.getElementById("nav-cart-link");
  const label = document.getElementById("nav-cart-label");
  if (!link) return;

  const cartId = getStoredCartId();
  if (cartId) {
    link.href = `/carts/${cartId}`;
    if (label) label.textContent = "Mi carrito";
    link.classList.add("has-cart");
  } else {
    link.href = "/products";
    if (label) label.textContent = "Mi carrito";
    link.classList.remove("has-cart");
  }
};

const ensureCart = async () => {
  const stored = getStoredCartId();
  if (stored) {
    try {
      const res = await fetch(`/api/carts/${stored}`);
      if (res.ok) return stored;
    } catch {
      /* reintenta crear */
    }
    localStorage.removeItem(CART_STORAGE_KEY);
  }

  const res = await fetch("/api/carts", { method: "POST" });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "No se pudo crear el carrito");

  const cartId = data.payload._id || data.payload.id;
  setStoredCartId(cartId);
  return cartId;
};

document.addEventListener("DOMContentLoaded", () => {
  updateNavCartLink();
  ensureCart().catch((err) => console.warn("Carrito:", err.message));
});

window.cartStorage = { getStoredCartId, setStoredCartId, ensureCart, updateNavCartLink };
