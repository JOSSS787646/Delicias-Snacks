/* ========== CARRITO.JS ========== */
// Cart state is managed in global.js via window.cartItems
// This file provides cart-specific utilities

// Quantity management
function incrementItem(idx) {
  if (!window.cartItems[idx]) return;
  if (!window.cartItems[idx].qty) window.cartItems[idx].qty = 1;
  window.cartItems[idx].qty++;
  window.cartItems[idx].price = window.cartItems[idx].basePrice * window.cartItems[idx].qty;
  updateCartUI();
}

function decrementItem(idx) {
  if (!window.cartItems[idx]) return;
  if (!window.cartItems[idx].qty || window.cartItems[idx].qty <= 1) {
    removeCartItem(idx);
    return;
  }
  window.cartItems[idx].qty--;
  window.cartItems[idx].price = window.cartItems[idx].basePrice * window.cartItems[idx].qty;
  updateCartUI();
}

// Guardamos la referencia original de addToCart
const _originalAddToCart = window.addToCart;

// Override addToCart para validar login + manejar cantidades
window.addToCart = function(product) {
  const user = localStorage.getItem("userLogged");

  // 🔒 Bloqueo si no hay sesión
  if (!user) {
    if (typeof openLogin === "function") {
      openLogin();
    } else {
      alert("Inicia sesión para agregar productos al carrito");
    }
    return;
  }

  const existing = window.cartItems.findIndex(i => i.id === product.id);

  if (existing >= 0) {
    window.cartItems[existing].qty = (window.cartItems[existing].qty || 1) + 1;
    window.cartItems[existing].price = window.cartItems[existing].basePrice * window.cartItems[existing].qty;
    updateCartUI();
    showToast('🛒 ' + product.name + ' x' + window.cartItems[existing].qty);
  } else {
    product.basePrice = product.price;
    product.qty = 1;
    window.cartItems.push(product);
    updateCartUI();
    showToast('🛒 ' + product.name + ' añadido al carrito');
  }
};

// Clear cart
window.clearCart = function() {
  window.cartItems = [];
  updateCartUI();
  showToast('🗑️ Carrito vaciado');
};

// Cart persistence via sessionStorage
function saveCart() {
  sessionStorage.setItem('deliciasCart', JSON.stringify(window.cartItems));
}

function loadCart() {
  const saved = sessionStorage.getItem('deliciasCart');
  if (saved) {
    try {
      window.cartItems = JSON.parse(saved);
      updateCartUI();
    } catch(e) {
      console.error("Error al cargar carrito:", e);
    }
  }
}

// Auto-save on changes
const _origUpdate = window.updateCartUI;
window.updateCartUI = function() {
  _origUpdate && _origUpdate();
  saveCart();
};

// 🔒 Bloqueo del carrito lateral si no hay sesión
function toggleCart() {
  const user = localStorage.getItem("userLogged");

  if (!user) {
    if (typeof openLogin === "function") {
      openLogin();
    } else {
      alert("Inicia sesión para ver tu carrito");
    }
    return;
  }

  const overlay = document.getElementById("cart-overlay");
  const sidebar = document.getElementById("cart-sidebar");

  overlay.classList.toggle("active");
  sidebar.classList.toggle("active");
}

// Load cart on page load
document.addEventListener('DOMContentLoaded', loadCart);