/* ========== GLOBAL.JS CORREGIDO COMPLETO ========== */

/* ================= NAVBAR SCROLL ================= */
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  }
});

/* ================= HAMBURGER MENU ================= */
window.toggleMenu = function () {
  const navLinks = document.getElementById("nav-links");
  const hamburger = document.getElementById("hamburger");
  if (!navLinks) return;
  navLinks.classList.toggle("active");
  if (hamburger) hamburger.classList.toggle("active");
};

document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("#nav-links a");
  links.forEach(link => {
    link.addEventListener("click", () => {
      const navLinks = document.getElementById("nav-links");
      const hamburger = document.getElementById("hamburger");
      if (navLinks) navLinks.classList.remove("active");
      if (hamburger) hamburger.classList.remove("active");
    });
  });
});

/* ================= SCROLL REVEAL ================= */
function initReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(el => observer.observe(el));
}
document.addEventListener("DOMContentLoaded", initReveal);

/* ================= TOAST ================= */
window.showToast = function (message, type = "success") {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toast.style.cssText = `
    position:fixed;
    bottom:80px;
    right:24px;
    z-index:9999;
    background:${type === "success" ? "#ff82aa" : "#1a1a2e"};
    color:white;
    padding:14px 22px;
    border-radius:50px;
    font-weight:700;
    font-size:14px;
    box-shadow:0 4px 20px rgba(0,0,0,0.2);
    animation: slideIn 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
};

/* ================= CART UI ================= */
window.cartItems = window.cartItems || [];

window.updateCartUI = function () {
  const count = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const footerEl = document.getElementById("cart-footer");
  const totalEl = document.getElementById("cart-total");

  const totalQty = window.cartItems.reduce((s, i) => s + (i.qty || 1), 0);
  if (count) count.textContent = totalQty;
  if (!itemsEl) return;

  if (window.cartItems.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Tu carrito está vacío 😢</p>';
    if (footerEl) footerEl.style.display = "none";
  } else {
    const total = window.cartItems.reduce((s, i) => s + i.price, 0);

    itemsEl.innerHTML = window.cartItems.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price} MXN</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="decrementItem(${idx})">−</button>
            <span>${item.qty || 1}</span>
            <button class="qty-btn" onclick="incrementItem(${idx})">+</button>
          </div>
        </div>
        <button class="cart-remove-btn" onclick="removeCartItem(${idx})">✕</button>
      </div>
    `).join("");

    if (footerEl) footerEl.style.display = "block";
    if (totalEl) totalEl.textContent = "$" + total + " MXN";
  }
};

window.removeCartItem = function (idx) {
  window.cartItems.splice(idx, 1);
  window.updateCartUI();
  if (typeof saveCart === "function") saveCart();
};

/* ================= CART TOGGLE ================= */
window.toggleCart = function () {
  const sidebar = document.getElementById("cart-sidebar");
  const overlay = document.getElementById("cart-overlay");
  if (!sidebar || !overlay) return;
  sidebar.classList.toggle("open");
  overlay.classList.toggle("open");
};

/* ================= CHECKOUT ================= */
window.openCheckout = function () {
  window.toggleCart();
  const modal = document.getElementById("checkout-modal");
  if (modal) {
    modal.style.display = "flex";
    const total = document.getElementById("cart-total");
    const display = document.getElementById("checkout-total-display");
    if (total && display) display.textContent = total.textContent;
  }
};

window.closeCheckout = function () {
  const modal = document.getElementById("checkout-modal");
  if (modal) modal.style.display = "none";
};

/* ================= PAYMENT ================= */
window.processPayment = function (e) {
  e.preventDefault();

  const name    = document.getElementById("pay-name")?.value.trim()    || "Cliente";
  const email   = document.getElementById("pay-email")?.value.trim()   || "";
  const address = document.getElementById("pay-address")?.value.trim() || "";
  const phone   = document.getElementById("pay-phone")?.value.trim()   || "";
  const phone2  = document.getElementById("pay-phone2")?.value.trim()  || "";
  const notes   = document.getElementById("pay-notes")?.value.trim()   || "";
  const totalEl = document.getElementById("checkout-total-display");
  const total   = totalEl ? totalEl.textContent : "$0 MXN";

  const orderData = { name, email, address, phone, phone2, notes };

  // Generar PDF del pedido
  generateOrderPDF(orderData, total, window.cartItems.slice());

  closeCheckout();

  setTimeout(() => {
    showToast("🎉 ¡Gracias " + name + "! Tu pedido fue enviado.");
    sendOrderToWhatsApp(orderData, total, window.cartItems.slice());
    window.cartItems = [];
    updateCartUI();
    if (typeof saveCart === "function") saveCart();
  }, 800);
};

/* ================= GENERAR PDF DEL PEDIDO ================= */
window.generateOrderPDF = function (orderData, total, items) {
  if (typeof window.jspdf === "undefined" && typeof window.jsPDF === "undefined") {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    script.onload = () => _buildPDF(orderData, total, items);
    document.head.appendChild(script);
  } else {
    _buildPDF(orderData, total, items);
  }
};

function _buildPDF(orderData, total, items) {
  const { jsPDF } = window.jspdf || window;
  const doc = new jsPDF();
  const { name, email, address, phone, phone2, notes } = orderData;
  const orderNum = "#DS" + Date.now().toString().slice(-6);

  // Encabezado rosa
  doc.setFillColor(255, 130, 170);
  doc.rect(0, 0, 210, 42, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("Delicias Snack", 105, 18, { align: "center" });
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Comprobante de Pedido  " + orderNum, 105, 32, { align: "center" });

  // Datos del cliente
  doc.setTextColor(30, 30, 30);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Datos del Cliente", 14, 56);
  doc.setFont("helvetica", "normal");
  let y = 65;
  doc.text("Nombre:       " + name, 14, y); y += 8;
  doc.text("Correo:       " + email, 14, y); y += 8;
  doc.text("Dirección:    " + address, 14, y); y += 8;
  doc.text("Teléfono:     " + phone, 14, y); y += 8;
  if (phone2) { doc.text("Tel. alterno: " + phone2, 14, y); y += 8; }
  doc.text("Fecha:        " + new Date().toLocaleDateString("es-MX", { dateStyle: "long" }), 14, y); y += 8;
  if (notes) {
    doc.text("Notas:        " + notes, 14, y); y += 8;
  }

  // Línea divisoria
  doc.setDrawColor(255, 130, 170);
  doc.setLineWidth(0.5);
  y += 4;
  doc.line(14, y, 196, y); y += 10;

  // Tabla productos
  doc.setFont("helvetica", "bold");
  doc.text("Producto", 14, y);
  doc.text("Cant.", 130, y);
  doc.text("Precio", 158, y); y += 5;
  doc.line(14, y, 196, y); y += 8;

  doc.setFont("helvetica", "normal");
  items.forEach(item => {
    if (y > 260) { doc.addPage(); y = 20; }
    doc.text(item.name.substring(0, 42), 14, y);
    doc.text(String(item.qty || 1), 135, y);
    doc.text("$" + item.price + " MXN", 155, y);
    y += 9;
  });

  // Total
  doc.setDrawColor(255, 130, 170);
  doc.line(14, y + 2, 196, y + 2); y += 12;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("TOTAL: " + total, 196, y, { align: "right" });

  // Footer
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(140, 140, 140);
  doc.text("📍 Calle 21 de marzo L2, sobre carretera, La Amistad", 105, 278, { align: "center" });
  doc.text("📞 +52 773 187 90 02  |  Horarios: 11:00 am – 9:30 pm", 105, 284, { align: "center" });

  doc.save("Pedido_DeliciasSnack_" + orderNum + ".pdf");
}

/* ================= ENVIAR A WHATSAPP ================= */
window.sendOrderToWhatsApp = function (orderData, total, items) {
  const { name, email, address, phone, phone2, notes } = orderData;
  const waPhone = "527731879002";

  let msg = `🛒 *NUEVO PEDIDO - Delicias Snack*\n\n`;
  msg += `👤 *Nombre:*      ${name}\n`;
  msg += `📧 *Correo:*      ${email}\n`;
  msg += `📍 *Dirección:*   ${address}\n`;
  msg += `📞 *Teléfono:*    ${phone}\n`;
  if (phone2) msg += `📱 *Tel. alterno:* ${phone2}\n`;
  msg += `📅 *Fecha:*       ${new Date().toLocaleDateString("es-MX")}\n`;
  if (notes) msg += `📝 *Notas:*       ${notes}\n`;
  msg += `\n*🧾 Detalle del pedido:*\n`;
  items.forEach(item => {
    msg += `• ${item.name} x${item.qty || 1} — $${item.price} MXN\n`;
  });
  msg += `\n💰 *TOTAL: ${total}*\n\n`;
  msg += `_Pedido generado desde deliciassnack.com_ 🎉`;

  window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`, "_blank");
};



