/* ========== INDEX.JS ========== */

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: 'Combo Alitas',
    category: 'para-antojo',
    price: 70,
    desc: 'Sabores: tamarindo habanero, mango habanero o BBQ. Los más pedidos.',
    img: 'https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=800&q=80&fit=crop'
  },
  {
    id: 4,
    name: 'Banderillas Coreanas Mixtas',
    category: 'para-antojo',
    price: 65,
    desc: 'Salchicha con queso manchego empanizada al estilo coreano. Súper antojo.',
    img: 'https://images.unsplash.com/photo-1617196034796-73dfb2b1c1b2?w=800&q=80&fit=crop'
  },
  {
    id: 8,
    name: 'Frappé Oreo',
    category: 'bebidas',
    price: 65,
    desc: 'Frappé cremoso de galleta Oreo. El favorito de chicos y grandes.',
    img: 'https://images.unsplash.com/photo-1599785209707-28f1fdf5b3b2?w=800&q=80&fit=crop'
  },
];

const TESTIMONIALS = [
  { name: 'Sofía Ramírez', role: 'Mamá de familia', stars: 5, text: 'Los snacks son increíbles, mis hijos los aman. La entrega fue rapidísima y todo llegó fresquito. ¡Definitivamente volveré a pedir!', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80' },
  { name: 'Alejandro Torres', role: 'Estudiante universitario', stars: 5, text: 'Por fin una tienda online con antojitos de calidad. Los precios son justos y la variedad es excelente. Las bebidas naturales son mis favoritas.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
  { name: 'María López', role: 'Oficinista, CDMX', stars: 5, text: 'Perfecto para el trabajo remoto. Llega justo a tiempo y los sabores son auténticos. El mix de frutos secos me tiene adicta.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
  { name: 'Carlos Vega', role: 'Estudiante de mercadotecnia', stars: 4, text: 'Increíble branding y posicionamiento web. La experiencia de usuario en el sitio es intuitiva y los productos llegan en perfecto estado.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80' },
  { name: 'Daniela Cruz', role: 'Mamá y chef amateur', stars: 5, text: 'Me encanta la variedad de opciones saludables. Las bebidas naturales son refrescantes y perfectas para la familia. ¡100% recomendado!', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80' },
  { name: 'Roberto Silva', role: 'Deportista, Guadalajara', stars: 5, text: 'Snacks saludables que realmente saben rico. Perfectos para antes y después del gym. El delivery siempre puntual y los precios muy accesibles.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80' },
];

// -- RENDER FEATURED PRODUCTS --
function renderFeaturedProducts() {
  const grid = document.getElementById('featured-products');
  if (!grid) return;
  grid.innerHTML = FEATURED_PRODUCTS.map(p => `
    <div class="product-card reveal" onclick="">
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      <div class="product-info">
        <span class="product-tag tag-${p.category}">${p.category.charAt(0).toUpperCase()+p.category.slice(1)}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-footer">
          <span class="product-price">$${p.price} MXN</span>
          <button class="btn-add-cart" onclick="addToCart({id:${p.id},name:'${p.name}',price:${p.price},img:'${p.img}'})">+ Agregar</button>
        </div>
      </div>
    </div>
  `).join('');
  // re-init reveal
  initReveal();
}

// -- RENDER TESTIMONIALS --
function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  if (!grid) return;
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card reveal">
      <div class="testimonial-stars">${'⭐'.repeat(t.stars)}</div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <img src="${t.avatar}" alt="${t.name}" class="testimonial-avatar" loading="lazy"/>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
  initReveal();
}

// -- CAROUSEL --
let currentSlide = 0;
const totalSlides = 4;

function initCarousel() {
  const dotsContainer = document.getElementById('carousel-dots');
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }
  setInterval(nextSlide, 5000);
}
function goToSlide(n) {
  currentSlide = (n + totalSlides) % totalSlides;
  const track = document.getElementById('carousel-track');
  if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}
function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

// -- INIT --
document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedProducts();
  renderTestimonials();
  initCarousel();
});


// ===== PARALLAX HERO =====
const hero = document.querySelector('.hero-full');

window.addEventListener('mousemove', (e) => {
  if (!hero) return;
  const x = (window.innerWidth / 2 - e.clientX) / 40;
  const y = (window.innerHeight / 2 - e.clientY) / 40;
  hero.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
});