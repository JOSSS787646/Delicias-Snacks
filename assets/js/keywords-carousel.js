/* ========================================================
   KEYWORDS-CAROUSEL.JS — Delicias Snack
   Carrusel estático de palabras/frases clave
   Selección de 28 frases (short + long tail mezcladas)
======================================================== */

const KEYWORDS_DATA = [
  // SHORT — una palabra con su definición breve
  { word: "Antojo",       desc: "Conecta con la emoción, no con el producto." },
  { word: "Sabor",        desc: "Refuerza la experiencia sensorial." },
  { word: "Frescura",     desc: "Asociado a calidad y confianza." },
  { word: "Diversión",    desc: "Ideal para público joven y redes sociales." },
  { word: "Cercanía",     desc: "Refuerza negocio local y trato humano." },
  { word: "Comodidad",    desc: "Valor clave para consumo rápido." },
  { word: "Calidad",      desc: "Eleva la percepción del negocio." },
  { word: "Variedad",     desc: "Justifica un menú amplio." },
  { word: "Disfrutar",    desc: "Lenguaje emocional, no comercial." },
  { word: "Alegría",      desc: "Muy alineado con identidad visual." },
  { word: "Compartir",    desc: "Impulsa consumo grupal." },
  { word: "Consentirse",  desc: "Habla de autocuidado y antojo." },
  { word: "Confianza",    desc: "Clave para madres de familia." },
  { word: "Autenticidad", desc: "Diferenciarse frente a la competencia." },

  // LONG TAIL — frase corta + concepto estratégico
  { word: "Un lugar para consentirte",         desc: "Con snacks · lenguaje emocional." },
  { word: "El antojo perfecto",                desc: "Para cualquier momento · versátil." },
  { word: "Momentos dulces que se recuerdan",  desc: "Conexión emocional profunda." },
  { word: "Snacks ideales para consentirte",   desc: "Autocuidado + antojo = venta." },
  { word: "Comida rápida con toque especial",  desc: "Diferenciación sutil del negocio." },
  { word: "Disfruta sin prisa",                desc: "Experiencia, no urgencia." },
  { word: "El rincón perfecto para algo dulce",desc: "Ideal para redes sociales." },
  { word: "Alegren el día",                    desc: "Mensaje emocional directo." },
  { word: "Un antojo que vale la pena",        desc: "Refuerzo de valor percibido." },
  { word: "Preparados con todo el cuidado",    desc: "Calidad como promesa." },
  { word: "Sabores que provocan volver",       desc: "Fidelización implícita." },
  { word: "Un espacio donde el sabor importa", desc: "Propuesta de valor central." },
  { word: "Comparte buenos momentos",          desc: "Disfruta la vida · social." },
  { word: "Snacks que hacen el momento mejor", desc: "Cierre emocional perfecto." },
];

/* ── Colores rotativos para cada card ── */
const CARD_COLORS = [
  { bg: "#fff0f7", accent: "#ff82aa", border: "#ffcce0" },
  { bg: "#f0f8ff", accent: "#3b82f6", border: "#bfdbfe" },
  { bg: "#fef9c3", accent: "#d97706", border: "#fde68a" },
  { bg: "#f0fdf4", accent: "#16a34a", border: "#bbf7d0" },
  { bg: "#fdf4ff", accent: "#9333ea", border: "#e9d5ff" },
  { bg: "#fff7ed", accent: "#ea580c", border: "#fed7aa" },
];

function buildTrack(trackEl, items, offset) {
  // Duplicar items para scroll infinito
  const doubled = [...items, ...items];
  trackEl.innerHTML = doubled.map((item, i) => {
    const color = CARD_COLORS[(i + offset) % CARD_COLORS.length];
    return `
      <div class="kw-card" style="background:${color.bg};border:1.5px solid ${color.border};">
        <span class="kw-word" style="color:${color.accent};">${item.word}</span>
        <span class="kw-desc">${item.desc}</span>
      </div>
    `;
  }).join('');
}

function initKeywordsCarousel() {
  const track1 = document.getElementById('kw-track');
  const track2 = document.getElementById('kw-track-2');

  // Fila 1: primeras 14 keywords (short)
  if (track1) buildTrack(track1, KEYWORDS_DATA.slice(0, 14), 0);

  // Fila 2: últimas 14 keywords (long tail)
  if (track2) buildTrack(track2, KEYWORDS_DATA.slice(14), 2);
}

document.addEventListener('DOMContentLoaded', initKeywordsCarousel);
