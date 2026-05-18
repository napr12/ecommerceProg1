const messageEl = document.getElementById("cart-message");
const qtyInput = document.getElementById("quantity-input");
const addBtn = document.getElementById("btn-add-to-cart");
const viewCartLink = document.getElementById("view-cart-link");

const showMessage = (text, isError = false) => {
  if (!messageEl) return;
  messageEl.textContent = text;
  messageEl.hidden = false;
  messageEl.classList.toggle("error", isError);
  messageEl.classList.toggle("success", !isError);
};

addBtn?.addEventListener("click", async () => {
  const productId = addBtn.dataset.productId;
  const quantity = Number(qtyInput?.value) || 1;

  addBtn.disabled = true;
  try {
    const cartId = await window.cartStorage.ensureCart();
    const res = await fetch(`/api/carts/${cartId}/products/${productId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Error al agregar producto");

    showMessage("¡Producto agregado al carrito!");
    if (viewCartLink) {
      viewCartLink.href = `/carts/${cartId}`;
      viewCartLink.hidden = false;
    }
    window.cartStorage.updateNavCartLink();
  } catch (err) {
    showMessage(err.message, true);
  } finally {
    addBtn.disabled = false;
  }
});
