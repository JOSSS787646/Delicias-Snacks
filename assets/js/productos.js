/* ========== PRODUCTOS.JS ========== */

const ALL_PRODUCTS = [
  // =========================
  // ¡PARA EL ANTOJO!
  // =========================
  { id: 1, name: 'Combo Alitas', category: 'para-antojo', price: 70, desc: 'Sabores: tamarindo habanero, mango habanero o BBQ.', img: 'https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=800&q=80&fit=crop' },
  { id: 2, name: 'Combo Alitas 2.0', category: 'para-antojo', price: 85, desc: 'Combo especial con porción extra. Ideal para compartir.', img: 'https://images.unsplash.com/photo-1604908177522-432b65f5a62e?w=800&q=80&fit=crop' },
  { id: 3, name: 'Papas a la Francesa', category: 'para-antojo', price: 45, desc: 'Papas crujientes recién hechas con sal y limón.', img: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=800&q=80&fit=crop' },
  { id: 4, name: 'Banderillas Coreanas Mixtas', category: 'para-antojo', price: 65, desc: 'Salchicha con queso manchego empanizada al estilo coreano.', img: 'https://images.unsplash.com/photo-1617196034796-73dfb2b1c1b2?w=800&q=80&fit=crop' },
  { id: 5, name: 'Banderilla Coreana de Queso', category: 'para-antojo', price: 75, desc: 'Banderilla rellena de puro queso manchego.', img: 'https://images.unsplash.com/photo-1625938145744-3c4b3e3aab41?w=800&q=80&fit=crop' },

  // =========================
  // BEBIDAS
  // =========================
  { id: 6, name: 'Aguas Naturales', category: 'bebidas', price: 25, desc: 'Sabores del día: limón, jamaica, horchata (según disponibilidad).', img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80&fit=crop' },
  { id: 7, name: 'Soda Italiana', category: 'bebidas', price: 50, desc: 'Refresco con perlas explosivas de sabores frutales.', img: 'https://images.unsplash.com/photo-1600275669137-8f96b59f7d7a?w=800&q=80&fit=crop' },
  { id: 8, name: 'Frappé Oreo', category: 'bebidas', price: 65, desc: 'Frappé cremoso sabor galleta Oreo.', img: 'https://images.unsplash.com/photo-1599785209707-28f1fdf5b3b2?w=800&q=80&fit=crop' },
  { id: 9, name: 'Frappé Gansito', category: 'bebidas', price: 65, desc: 'Frappé dulce inspirado en Gansito.', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80&fit=crop' },
  { id: 10, name: 'Frappé Kinder Delice', category: 'bebidas', price: 65, desc: 'Frappé de chocolate con toque Kinder.', img: 'https://images.unsplash.com/photo-1523362628745-0c100150b7a5?w=800&q=80&fit=crop' },
  { id: 11, name: 'Frappé Taro', category: 'bebidas', price: 65, desc: 'Frappé de taro cremoso estilo oriental.', img: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80&fit=crop' },
  { id: 12, name: 'Fresas con Crema', category: 'bebidas', price: 70, desc: 'Fresas naturales con crema dulce.', img: 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=800&q=80&fit=crop' },
  { id: 13, name: 'Frappé Mazapán', category: 'bebidas', price: 65, desc: 'Bebida fría sabor mazapán.', img: 'https://images.unsplash.com/photo-1599785209707-28f1fdf5b3b2?w=800&q=80&fit=crop' },

  // =========================
  // SNACKS
  // =========================
  { id: 14, name: 'Raspado Chico', category: 'snacks', price: 30, desc: 'Raspado de hielo con jarabe de sabores.', img: 'https://images.unsplash.com/photo-1626078292507-6d51d39fce15?w=800&q=80&fit=crop' },
  { id: 15, name: 'Raspado Grande', category: 'snacks', price: 40, desc: 'Raspado grande con más sabor.', img: 'https://images.unsplash.com/photo-1626078292507-6d51d39fce15?w=800&q=80&fit=crop' },
  { id: 16, name: 'Chicharrón Preparado Chico', category: 'snacks', price: 25, desc: 'Chicharrón con limón, chile y salsas.', img: 'https://images.unsplash.com/photo-1625232152359-0b9f7a6f7c62?w=800&q=80&fit=crop' },
  { id: 17, name: 'Chicharrón Preparado Grande', category: 'snacks', price: 45, desc: 'Chicharrón grande preparado con salsas.', img: 'https://images.unsplash.com/photo-1625232152359-0b9f7a6f7c62?w=800&q=80&fit=crop' },
  { id: 18, name: 'Dorilocos', category: 'snacks', price: 30, desc: 'Doritos preparados con chamoy, limón y gomitas.', img: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&q=80&fit=crop' },
  { id: 19, name: 'Manzanas Locas', category: 'snacks', price: 50, desc: 'Manzana con chamoy, chile y dulces.', img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800&q=80&fit=crop' },
  { id: 20, name: 'Tostitos Preparados', category: 'snacks', price: 45, desc: 'Tostitos con salsas, limón y toppings.', img: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&q=80&fit=crop' },

  // =========================
  // NEW (CATEGORÍA NORMAL)
  // =========================
  { id: 21, name: 'Crepas', category: 'new', price: 50, desc: 'Crepa dulce rellena de chocolate, fresa o plátano.', img: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80&fit=crop' },
  { id: 22, name: 'Nachos', category: 'new', price: 45, desc: 'Nachos con queso derretido y jalapeños.', img: 'https://images.unsplash.com/photo-1585238342028-4bbc7f6f84d7?w=800&q=80&fit=crop' },
  { id: 23, name: 'Bolis Gourmet', category: 'new', price: 23, desc: 'Bolis artesanales gourmet de sabores variados.', img: 'https://images.unsplash.com/photo-1599785209707-28f1fdf5b3b2?w=800&q=80&fit=crop' },
];

const GALLERY_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=600&q=80&fit=crop', alt: 'Snacks coloridos' },
  { src: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80&fit=crop', alt: 'Bebidas naturales' },
  { src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&q=80&fit=crop', alt: 'Crepas dulces' },
  { src: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&q=80&fit=crop', alt: 'Papas a la francesa' },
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