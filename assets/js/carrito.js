/* ========== CARRITO.JS CORREGIDO COMPLETO ========== */

/* =====================================================
   ESTADO INICIAL
===================================================== */
window.cartItems = window.cartItems || [];

/* =====================================================
   AGREGAR AL CARRITO
===================================================== */
window.addToCart = function (product) {
  if (!product || !product.id) return;

  const existingIndex = window.cartItems.findIndex(item => item.id === product.id);

  if (existingIndex >= 0) {
    window.cartItems[existingIndex].qty = (window.cartItems[existingIndex].qty || 1) + 1;
    window.cartItems[existingIndex].price =
      window.cartItems[existingIndex].basePrice * window.cartItems[existingIndex].qty;

    window.showToast && window.showToast(
      `🛒 ${product.name} x${window.cartItems[existingIndex].qty}`
    );
  } else {
    window.cartItems.push({
      ...product,
      basePrice: product.price,
      qty: 1,
      price: product.price,
    });
    window.showToast && window.showToast(`🛒 ${product.name} añadido al carrito`);
  }

  window.updateCartUI && window.updateCartUI();
  saveCart();
};

/* =====================================================
   CONTROL DE CANTIDADES
===================================================== */
window.incrementItem = function (idx) {
  if (!window.cartItems[idx]) return;
  window.cartItems[idx].qty = (window.cartItems[idx].qty || 1) + 1;
  window.cartItems[idx].price = window.cartItems[idx].basePrice * window.cartItems[idx].qty;
  window.updateCartUI && window.updateCartUI();
  saveCart();
};

window.decrementItem = function (idx) {
  if (!window.cartItems[idx]) return;
  if (!window.cartItems[idx].qty || window.cartItems[idx].qty <= 1) {
    window.removeCartItem && window.removeCartItem(idx);
    return;
  }
  window.cartItems[idx].qty--;
  window.cartItems[idx].price = window.cartItems[idx].basePrice * window.cartItems[idx].qty;
  window.updateCartUI && window.updateCartUI();
  saveCart();
};

/* =====================================================
   VACIAR CARRITO
===================================================== */
window.clearCart = function () {
  window.cartItems = [];
  window.updateCartUI && window.updateCartUI();
  window.showToast && window.showToast("🗑️ Carrito vaciado");
  saveCart();
};

/* =====================================================
   GUARDAR Y CARGAR CARRITO (sessionStorage)
===================================================== */
function saveCart() {
  try {
    sessionStorage.setItem("deliciasCart", JSON.stringify(window.cartItems));
  } catch (e) {
    console.warn("No se pudo guardar el carrito:", e);
  }
}

function loadCart() {
  try {
    const saved = sessionStorage.getItem("deliciasCart");
    if (saved) window.cartItems = JSON.parse(saved);
  } catch (e) {
    console.error("Error al cargar carrito:", e);
    window.cartItems = [];
  }
  window.updateCartUI && window.updateCartUI();
}

/* =====================================================
   INIT
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  loadCart();

  // Botón del carrito en navbar
  const cartBtn = document.querySelector(".cart-btn");
  if (cartBtn) {
    // Remover onclick inline para evitar doble disparo
    cartBtn.removeAttribute("onclick");
    cartBtn.addEventListener("click", () => {
      window.toggleCart && window.toggleCart();
    });
  }
});
