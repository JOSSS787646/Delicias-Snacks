/* ========== PRODUCTOS.JS ========== */

const ALL_PRODUCTS = [
  // =========================
  // ¡PARA EL ANTOJO!
  // =========================
  { id: 1, name: 'Combo Alitas', category: 'para-antojo', price: 70, desc: 'Sabores: tamarindo habanero, mango habanero o BBQ.', img: 'assets/img/alitas.png' },
  { id: 2, name: 'Combo Alitas 2.0', category: 'para-antojo', price: 85, desc: 'Combo especial con porción extra. Ideal para compartir.', img: 'assets/img/alitas.png' },
  { id: 3, name: 'Papas a la Francesa', category: 'para-antojo', price: 45, desc: 'Papas crujientes recién hechas con sal y limón.', img: 'assets/img/papas.png' },
  { id: 4, name: 'Banderillas Coreanas Mixtas', category: 'para-antojo', price: 65, desc: 'Salchicha con queso manchego empanizada al estilo coreano.', img: 'assets/img/banderilla.png' },
  { id: 5, name: 'Banderilla Coreana de Queso', category: 'para-antojo', price: 75, desc: 'Banderilla rellena de puro queso manchego.', img: 'assets/img/banderilla.png' },

  // =========================
  // BEBIDAS
  // =========================
  { id: 6, name: 'Aguas Naturales', category: 'bebidas', price: 25, desc: 'Sabores del día: limón, jamaica, horchata (según disponibilidad).', img: 'assets/img/aguas.png' },
  { id: 7, name: 'Soda Italiana', category: 'bebidas', price: 50, desc: 'Refresco con perlas explosivas de sabores frutales.', img: 'assets/img/soda.png' },
  { id: 8, name: 'Frappé Oreo', category: 'bebidas', price: 65, desc: 'Frappé cremoso sabor galleta Oreo.', img: 'assets/img/oreo.png' },
  { id: 9, name: 'Frappé Gansito', category: 'bebidas', price: 65, desc: 'Frappé dulce inspirado en Gansito.', img: 'assets/img/gansito.png' },
  { id: 10, name: 'Frappé Kinder Delice', category: 'bebidas', price: 65, desc: 'Frappé de chocolate con toque Kinder.', img: 'assets/img/kinder.png' },
  { id: 11, name: 'Frappé Taro', category: 'bebidas', price: 65, desc: 'Frappé de taro cremoso estilo oriental.', img: 'assets/img/taro.png' },
  { id: 12, name: 'Fresas con Crema', category: 'bebidas', price: 70, desc: 'Fresas naturales con crema dulce.', img: 'assets/img/fresas con crema.png' },
  { id: 13, name: 'Frappé Mazapán', category: 'bebidas', price: 65, desc: 'Bebida fría sabor mazapán.', img: 'assets/img/mazapan.png' },

  // =========================
  // SNACKS
  // =========================
  { id: 14, name: 'Raspado Chico', category: 'snacks', price: 30, desc: 'Raspado de hielo con jarabe de sabores.', img: 'assets/img/raspados.png' },
  { id: 15, name: 'Raspado Grande', category: 'snacks', price: 40, desc: 'Raspado grande con más sabor.', img: 'assets/img/raspados.png' },
  { id: 16, name: 'Chicharrón Preparado Chico', category: 'snacks', price: 25, desc: 'Chicharrón con limón, chile y salsas.', img: 'assets/img/preparado.png' },
  { id: 17, name: 'Chicharrón Preparado Grande', category: 'snacks', price: 45, desc: 'Chicharrón grande preparado con salsas.', img: 'assets/img/preparado.png' },
  { id: 18, name: 'Dorilocos', category: 'snacks', price: 30, desc: 'Doritos preparados con chamoy, limón y gomitas.', img: 'assets/img/dorilocos.png' },
  { id: 19, name: 'Manzanas Locas', category: 'snacks', price: 50, desc: 'Manzana con chamoy, chile y dulces.', img: 'assets/img/manzanas.png' },
  { id: 20, name: 'Tostitos Preparados', category: 'snacks', price: 45, desc: 'Tostitos con salsas, limón y toppings.', img: 'assets/img/nachos.png' },

  // =========================
  // NEW (CATEGORÍA NORMAL)
  // =========================
  { id: 21, name: 'Crepas', category: 'new', price: 50, desc: 'Crepa dulce rellena de chocolate, fresa o plátano.', img: 'assets/img/crepas.png' },
  { id: 22, name: 'Nachos', category: 'new', price: 45, desc: 'Nachos con queso derretido y jalapeños.', img: 'assets/img/nachos.png' },
  { id: 23, name: 'Bolis', category: 'new', price: 23, desc: 'Bolis artesanales gourmet de sabores variados.', img: 'assets/img/boli.png' },
];

let currentCategory = 'all';
let searchQuery = '';

function getCatLabel(cat) {
  const labels = {
    'para-antojo': '😋 ¡Para el antojo!',
    bebidas: '🥤 Bebidas',
    snacks: '🍿 Snacks',
    new: '✨ New'
  };
  return labels[cat] || cat;
}

function renderProducts(products) {
  const grid = document.getElementById('products-grid');
  const noResults = document.getElementById('no-results');
  if (!grid) return;

  if (!products.length) {
    grid.innerHTML = '';
    if (noResults) noResults.style.display = 'block';
    return;
  }
  if (noResults) noResults.style.display = 'none';

  grid.innerHTML = products.map(p => `
    <div class="product-card reveal">
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      <div class="product-info">
        <span class="product-tag tag-${p.category}">${getCatLabel(p.category)}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-footer">
          <span class="product-price">$${p.price} MXN</span>
          <button class="btn-add-cart" onclick="addToCart({id:${p.id},name:'${p.name}',price:${p.price},img:'${p.img}'})">+ Agregar</button>
        </div>
      </div>
    </div>
  `).join('');

  if (typeof initReveal === 'function') initReveal();
}

function filterProducts(cat) {
  currentCategory = cat;
  document.querySelectorAll('.filter-btn').forEach(btn =>
    btn.classList.toggle('active', btn.dataset.cat === cat)
  );
  applyFilters();
}

function searchProducts() {
  searchQuery = document.getElementById('search-input').value.toLowerCase();
  applyFilters();
}

function applyFilters() {
  let filtered = ALL_PRODUCTS;
  if (currentCategory !== 'all') filtered = filtered.filter(p => p.category === currentCategory);
  if (searchQuery) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchQuery) ||
      p.desc.toLowerCase().includes(searchQuery)
    );
  }
  renderProducts(filtered);

  const titles = {
    all: 'Catálogo Completo',
    'para-antojo': '¡Para el Antojo!',
    bebidas: 'Bebidas',
    snacks: 'Snacks',
    new: 'New'
  };
  const titleEl = document.getElementById('catalog-title');
  if (titleEl) titleEl.innerHTML = (titles[currentCategory] || 'Catálogo') + ' <span class="highlight-pink">Delicias Snack</span>';
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = GALLERY_IMAGES.map(img => `
    <div class="gallery-item">
      <img src="${img.src}" alt="${img.alt}" loading="lazy"/>
      <div class="gallery-overlay">${img.alt}</div>
    </div>
  `).join('');
}

function handleHashCategory() {
  const hash = window.location.hash.replace('#', '');
  const validCats = ['para-antojo', 'bebidas', 'snacks', 'new'];
  if (validCats.includes(hash)) filterProducts(hash);
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts(ALL_PRODUCTS);
  renderGallery();
  handleHashCategory();
});
window.addEventListener('hashchange', handleHashCategory);