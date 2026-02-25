/* ========== GLOBAL.JS ========== */

// ---- NAVBAR SCROLL ----
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }
});

// ---- HAMBURGER MENU ----
function toggleMenu() {
  const navLinks = document.getElementById('nav-links');
  const hamburger = document.getElementById('hamburger');
  if (navLinks) navLinks.classList.toggle('open');
  if (hamburger) hamburger.classList.toggle('active');
}

// ---- SCROLL REVEAL ----
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.15 });
  reveals.forEach(el => observer.observe(el));
}
document.addEventListener('DOMContentLoaded', initReveal);

// ---- POPUP ----
function closePopup() {
  const overlay = document.getElementById('popup-overlay');
  if (overlay) {
    overlay.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => overlay.classList.add('hidden'), 300);
    sessionStorage.setItem('popupShown', '1');
  }
}
function claimPopupOffer() {
  const email = document.getElementById('popup-email');
  if (!email) return;
  if (!email.value || !/\S+@\S+\.\S+/.test(email.value)) {
    email.style.borderColor = '#ff4444';
    email.placeholder = 'Ingresa un email válido';
    return;
  }
  showToast('🎉 ¡Listo! Tu descuento del 10% fue enviado a ' + email.value);
  closePopup();
}
window.addEventListener('DOMContentLoaded', () => {
  if (!sessionStorage.getItem('popupShown')) {
    setTimeout(() => {
      const overlay = document.getElementById('popup-overlay');
      if (overlay) overlay.classList.remove('hidden');
    }, 2500);
  } else {
    const overlay = document.getElementById('popup-overlay');
    if (overlay) overlay.classList.add('hidden');
  }
});

// ---- TOAST ----
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toast.style.cssText = `
    position:fixed; bottom:80px; right:24px; z-index:9999;
    background:${type === 'success' ? '#ff82aa' : '#1a1a2e'};
    color:white; padding:14px 22px; border-radius:50px;
    font-family:var(--font-b,sans-serif); font-weight:700; font-size:14px;
    box-shadow:0 4px 20px rgba(0,0,0,0.2);
    animation:slideUp 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.animation = 'fadeOut 0.3s ease forwards'; setTimeout(() => toast.remove(), 300); }, 3500);
}

// ---- NEWSLETTER ----
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  if (input && input.value) {
    showToast('✅ ¡Suscrito exitosamente! Gracias por unirte.');
    input.value = '';
  }
}

// ---- ACTIVE NAV ----
document.addEventListener('DOMContentLoaded', () => {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});

// ---- CART TOGGLE ----
function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  if (sidebar) sidebar.classList.toggle('open');
  if (overlay) overlay.classList.toggle('open');
}

// ---- CHECKOUT MODAL ----
function openCheckout() {
  toggleCart();
  const modal = document.getElementById('checkout-modal');
  if (modal) {
    modal.style.display = 'flex';
    const total = document.getElementById('cart-total');
    const display = document.getElementById('checkout-total-display');
    if (total && display) display.textContent = total.textContent;
  }
}
function closeCheckout() {
  const modal = document.getElementById('checkout-modal');
  if (modal) modal.style.display = 'none';
}

// ---- PAYMENT ----
function formatCard(input) {
  let v = input.value.replace(/\D/g, '');
  input.value = v.replace(/(\d{4})/g, '$1 ').trim();
}
function formatExp(input) {
  let v = input.value.replace(/\D/g, '');
  if (v.length >= 2) v = v.slice(0,2) + '/' + v.slice(2);
  input.value = v;
}
function processPayment(e) {
  e.preventDefault();
  const name = document.getElementById('pay-name').value;
  const card = document.getElementById('pay-card').value.replace(/\s/g,'');
  const cvv  = document.getElementById('pay-cvv').value;
  const exp  = document.getElementById('pay-exp').value;

  if (card.length !== 16) { showToast('❌ Número de tarjeta inválido', 'error'); return; }
  if (cvv.length !== 3)   { showToast('❌ CVV inválido', 'error'); return; }
  if (!exp.match(/^\d{2}\/\d{2}$/)) { showToast('❌ Fecha de vencimiento inválida', 'error'); return; }

  closeCheckout();
  setTimeout(() => {
    showSuccessModal(name);
    window.cartItems = [];
    updateCartUI();
  }, 500);
}
function showSuccessModal(name) {
  const modal = document.createElement('div');
  modal.innerHTML = `
    <div style="position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:3000;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:white;border-radius:24px;padding:48px;text-align:center;max-width:420px;animation:popIn 0.4s cubic-bezier(0.34,1.56,0.64,1);">
        <div style="font-size:4rem;margin-bottom:16px;">🎉</div>
        <h2 style="font-family:'Fredoka One',cursive;font-size:2rem;color:#1a1a2e;margin-bottom:12px;">¡Pago Exitoso!</h2>
        <p style="color:#6b7280;margin-bottom:8px;">¡Gracias <strong>${name}</strong>!</p>
        <p style="color:#6b7280;margin-bottom:28px;">Tu pedido está siendo procesado. Recibirás un correo de confirmación pronto. 📧</p>
        <button onclick="this.closest('div').parentElement.remove()" style="background:#ff82aa;color:white;border:none;padding:12px 32px;border-radius:50px;font-weight:700;font-size:15px;cursor:pointer;">¡Perfecto!</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

// ---- CART UI UPDATE (shared) ----
window.cartItems = window.cartItems || [];
function updateCartUI() {
  const count = document.getElementById('cart-count');
  const itemsEl = document.getElementById('cart-items');
  const footerEl = document.getElementById('cart-footer');
  const totalEl  = document.getElementById('cart-total');

  if (count) count.textContent = window.cartItems.length;
  if (!itemsEl) return;

  if (window.cartItems.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Tu carrito está vacío 😢</p>';
    if (footerEl) footerEl.style.display = 'none';
  } else {
    const total = window.cartItems.reduce((s, i) => s + i.price, 0);
    itemsEl.innerHTML = window.cartItems.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price} MXN</div>
        </div>
        <button class="cart-item-remove" onclick="removeCartItem(${idx})">✕</button>
      </div>
    `).join('');
    if (footerEl) footerEl.style.display = 'block';
    if (totalEl) totalEl.textContent = '$' + total + ' MXN';
  }
}
function removeCartItem(idx) {
  window.cartItems.splice(idx, 1);
  updateCartUI();
}
function addToCart(product) {
  window.cartItems.push(product);
  updateCartUI();
  showToast('🛒 ' + product.name + ' añadido al carrito');
}


// ===== REVEAL ON SCROLL =====
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', initReveal);