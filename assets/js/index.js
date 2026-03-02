/* ========== INDEX.JS CORREGIDO ========== */

/* =============================
   DATA
============================= */

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: 'Combo Alitas',
    category: 'para-antojo',
    price: 70,
    desc: 'Sabores: tamarindo habanero, mango habanero o BBQ. Los más pedidos.',
    img: 'assets/img/alitas.png'
  },
  {
    id: 4,
    name: 'Banderillas Coreanas Mixtas',
    category: 'para-antojo',
    price: 65,
    desc: 'Salchicha con queso manchego empanizada al estilo coreano. Súper antojo.',
    img: 'assets/img/banderilla.png'
  },
  {
    id: 8,
    name: 'Frappé Oreo',
    category: 'bebidas',
    price: 65,
    desc: 'Frappé cremoso de galleta Oreo. El favorito de chicos y grandes.',
    img: 'assets/img/oreo.png'
  }
];

const TESTIMONIALS = [
  { 
    name: 'Andrea Martínez', 
    role: 'Estudiante universitaria', 
    stars: 5, 
    text: 'Las papas a la francesa son mi salvación en época de exámenes. Crujientes, bien servidas y llegan calientitas. ¡También amo los frappes de chocolate!' 
  },
  { 
    name: 'Luis Hernández', 
    role: 'Estudiante de ingeniería', 
    stars: 5, 
    text: 'Las banderillas coreanas están brutales. Siempre pido combo con papas y frappe cuando estoy estudiando con mis amigos. Súper recomendado para el antojo nocturno.' 
  },
  { 
    name: 'Mariana Gómez', 
    role: 'Mamá de dos niños', 
    stars: 5, 
    text: 'A mis hijos les encantan las alitas y las papas. Es perfecto para los fines de semana en familia. Todo llega fresco y con excelente presentación.' 
  },
  { 
    name: 'Carlos Ruiz', 
    role: 'Universitario', 
    stars: 4, 
    text: 'Los nachos con queso amarillo están increíbles. Buena porción y excelente sabor. Ideal para ver partidos o hacer maratón de estudio.' 
  },
  { 
    name: 'Patricia López', 
    role: 'Mamá de familia', 
    stars: 5, 
    text: 'Me encanta pedir las banderillas y frappes para las tardes con mis hijos. Es práctico, delicioso y siempre queda perfecto para compartir.' 
  },
  { 
    name: 'Fernanda Torres', 
    role: 'Estudiante de medicina', 
    stars: 5, 
    text: 'Después de clases largas, nada como unas papas cargadas y un frappe de oreo. Siempre cumplen con el sabor y la calidad.' 
  }
];


/* =============================
   RENDER PRODUCTS
============================= */

function renderFeaturedProducts() {
  const grid = document.getElementById('featured-products');
  if (!grid) return;

  grid.innerHTML = FEATURED_PRODUCTS.map(p => `
    <div class="product-card reveal">
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      <div class="product-info">
        <span class="product-tag tag-${p.category}">
          ${p.category.charAt(0).toUpperCase() + p.category.slice(1)}
        </span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-footer">
          <span class="product-price">$${p.price} MXN</span>
          <button class="btn-add-cart">
            + Agregar
          </button>
        </div>
      </div>
    </div>
  `).join('');

  if (typeof initReveal === "function") {
    initReveal();
  }
}


/* =============================
   RENDER TESTIMONIALS
============================= */

function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  if (!grid) return;

  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card reveal">
      <div class="testimonial-stars">${'⭐'.repeat(t.stars)}</div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');

  if (typeof initReveal === "function") {
    initReveal();
  }
}


/* =============================
   CAROUSEL
============================= */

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
  if (track) {
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  document.querySelectorAll('.carousel-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}


/* =============================
   PARALLAX HERO
============================= */

function initParallax() {
  const hero = document.querySelector('.hero-full');
  if (!hero) return;

  window.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;
    hero.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
  });
}


/* =============================
   VIDEO AUTOPLAY FIX
============================= */

function initVideo() {
  const video = document.querySelector('.video-wrapper video');
  if (!video) return;

  video.muted = true;

  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      console.log("Autoplay bloqueado por el navegador.");
    });
  }
}


/* =============================
   INIT GENERAL
============================= */

document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedProducts();
  renderTestimonials();
  initCarousel();
  initParallax();
  initVideo();
});