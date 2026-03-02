/* ========== CHATBOT.JS — Delicias Snack (Actualizado) ========== */

const BOT_NAME = 'DeliBot 🤖';

/* =====================================================
   BASE DE CONOCIMIENTO — Menú real de Delicias Snack
===================================================== */

const FAQ_RESPONSES = [

  // ── SALUDOS ──
  {
    keywords: ['hola', 'hello', 'buenos', 'hey', 'buenas', 'hi', 'ola', 'buen dia', 'buen día'],
    response: '¡Hola! 👋 Soy <strong>DeliBot</strong>, el asistente virtual de <strong>Delicias Snack</strong>. Estoy aquí para ayudarte con todo lo que necesites.<br><br>Puedo ayudarte con:<br>😋 <strong>Nuestros productos</strong><br>💰 <strong>Precios</strong><br>📦 <strong>Cómo hacer un pedido</strong><br>📍 <strong>Ubicación y horarios</strong><br>📞 <strong>Contacto</strong><br><br>¿Por dónde empezamos? 🎉'
  },

  // ── CATEGORÍAS GENERALES ──
  {
    keywords: ['que tienen', 'qué tienen', 'menu', 'menú', 'carta', 'productos', 'catalogo', 'catálogo', 'que venden', 'qué venden', 'que hay', 'qué hay', 'que ofrecen'],
    response: '🍽️ Aquí va nuestro menú completo:<br><br>😋 <strong>Para el Antojo</strong><br>• Combo Alitas (tamarindo habanero, mango habanero o BBQ) — $70<br>• Combo Alitas 2.0 (porción extra) — $85<br>• Papas a la Francesa — $45<br>• Banderilla Coreana Mixta — $65<br>• Banderilla Coreana de Queso — $75<br><br>🥤 <strong>Bebidas</strong><br>• Aguas Naturales (limón, jamaica, horchata) — $25<br>• Soda Italiana (perlas explosivas) — $50<br>• Frappés varios (Oreo, Gansito, Kinder, Taro, Mazapán) — $65<br>• Fresas con Crema — $70<br><br>🍿 <strong>Snacks</strong><br>• Raspados Chico / Grande — $30 / $40<br>• Chicharrón Preparado Chico / Grande — $25 / $45<br>• Dorilocos — $30<br>• Manzanas Locas — $50<br>• Tostitos Preparados — $45<br><br>✨ <strong>New</strong><br>• Crepas (chocolate, fresa o plátano) — $50<br>• Nachos con queso — $45<br>• Bolis Gourmet — $23<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Ver catálogo completo →</a>'
  },

  // ── PARA EL ANTOJO ──
  {
    keywords: ['alita', 'alitas', 'ala', 'alas', 'combo alitas'],
    response: '🍗 ¡Las alitas son uno de nuestros bestsellers!<br><br><strong>Combo Alitas</strong> — $70 MXN<br>Disponibles en 3 sabores:<br>• 🌶️ Tamarindo Habanero<br>• 🥭 Mango Habanero<br>• 🍖 BBQ<br><br><strong>Combo Alitas 2.0</strong> — $85 MXN<br>Porción extra, ideal para compartir.<br><br>💬 ¿Quieres pedirlas? Escríbenos por WhatsApp o agrégalas desde el <a href="productos.html#antojitos" style="color:#ff82aa;font-weight:800;">catálogo →</a>'
  },
  {
    keywords: ['papa', 'papas', 'francesa', 'francesas'],
    response: '🍟 <strong>Papas a la Francesa</strong> — $45 MXN<br><br>Crujientes, recién hechas con sal y limón. ¡El acompañamiento perfecto para cualquier pedido!<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Agregar al carrito →</a>'
  },
  {
    keywords: ['banderilla', 'banderillas', 'coreana', 'coreanas'],
    response: '🍢 ¡Las banderillas coreanas son una delicia única!<br><br><strong>Banderilla Coreana Mixta</strong> — $65 MXN<br>Salchicha con queso manchego, empanizada al estilo coreano.<br><br><strong>Banderilla Coreana de Queso</strong> — $75 MXN<br>Rellena de puro queso manchego. 🧀<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Ver en catálogo →</a>'
  },

  // ── BEBIDAS ──
  {
    keywords: ['bebida', 'bebidas', 'agua', 'aguas', 'natural', 'naturales', 'jamaica', 'horchata', 'limon'],
    response: '🥤 <strong>Aguas Naturales</strong> — $25 MXN<br><br>Preparadas diariamente con fruta fresca. Sabores del día (según disponibilidad):<br>• 🍋 Limón<br>• 🌺 Jamaica<br>• 🍚 Horchata<br><br>¡Sin conservadores, solo sabor natural! 🌿'
  },
  {
    keywords: ['soda', 'italiana', 'soda italiana', 'perla', 'perlas'],
    response: '🫧 <strong>Soda Italiana</strong> — $50 MXN<br><br>Un refresco especial con perlas explosivas de sabores frutales. ¡Una experiencia diferente en cada sorbo!<br><br>👉 <a href="productos.html#bebidas" style="color:#ff82aa;font-weight:800;">Ver bebidas →</a>'
  },
  {
    keywords: ['frappe', 'frappé', 'frappes', 'frappés', 'oreo', 'gansito', 'kinder', 'taro', 'mazapan', 'mazapán'],
    response: '🧋 ¡Nuestros frappés son un must! Todos a <strong>$65 MXN</strong>:<br><br>• 🍪 <strong>Frappé Oreo</strong> — cremoso sabor galleta<br>• 🎂 <strong>Frappé Gansito</strong> — dulce y nostálgico<br>• 🍫 <strong>Frappé Kinder Delice</strong> — chocolate con toque Kinder<br>• 🧊 <strong>Frappé Taro</strong> — estilo oriental cremoso<br>• 🍬 <strong>Frappé Mazapán</strong> — sabor mazapán inigualable<br><br>🍓 También tenemos <strong>Fresas con Crema</strong> — $70 MXN<br><br>👉 <a href="productos.html#bebidas" style="color:#ff82aa;font-weight:800;">Ver todas las bebidas →</a>'
  },
  {
    keywords: ['fresas', 'fresa', 'crema', 'fresas con crema'],
    response: '🍓 <strong>Fresas con Crema</strong> — $70 MXN<br><br>Fresas naturales frescas con crema dulce. ¡El clásico mexicano que nunca falla!<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Ver catálogo →</a>'
  },

  // ── SNACKS ──
  {
    keywords: ['snack', 'snacks', 'colacion', 'colación', 'botanear'],
    response: '🍿 Sección de <strong>Snacks</strong>:<br><br>• ❄️ Raspado Chico — $30 | Grande — $40<br>• 🧂 Chicharrón Preparado Chico — $25 | Grande — $45<br>• 🌽 Dorilocos — $30<br>• 🍎 Manzanas Locas — $50<br>• 🌮 Tostitos Preparados — $45<br><br>¡Todo preparado al momento con los mejores ingredientes! 🌶️<br><br>👉 <a href="productos.html#snacks" style="color:#ff82aa;font-weight:800;">Ver snacks →</a>'
  },
  {
    keywords: ['raspado', 'raspados', 'hielo', 'nieve'],
    response: '❄️ <strong>Raspados</strong>:<br><br>• Chico — $30 MXN<br>• Grande — $40 MXN<br><br>Raspado de hielo con jarabes de sabores. ¡Perfecto para el calor! ☀️<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Pedir ahora →</a>'
  },
  {
    keywords: ['chicharron', 'chicharrón', 'preparado'],
    response: '🧂 <strong>Chicharrón Preparado</strong>:<br><br>• Chico — $25 MXN<br>• Grande — $45 MXN<br><br>Con limón, chile y salsas al gusto. ¡Puro sabor! 🌶️<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Ver en catálogo →</a>'
  },
  {
    keywords: ['doriloco', 'dorilocos', 'doritos'],
    response: '🌽 <strong>Dorilocos</strong> — $30 MXN<br><br>Doritos preparados con chamoy, limón, gomitas y más. ¡Una combinación que engancha!<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Ver en catálogo →</a>'
  },
  {
    keywords: ['manzana', 'manzanas', 'manzanas locas'],
    response: '🍎 <strong>Manzanas Locas</strong> — $50 MXN<br><br>Manzana fresca con chamoy, chile y dulces. ¡Dulce, picante y fresco al mismo tiempo! 🌶️🍬<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Ver en catálogo →</a>'
  },
  {
    keywords: ['tostito', 'tostitos', 'nacho', 'nachos'],
    response: '🌮 <strong>Tostitos Preparados</strong> — $45 MXN<br>Con salsas, limón y toppings.<br><br>🧀 <strong>Nachos</strong> (sección New) — $45 MXN<br>Nachos con queso derretido y jalapeños.<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Ver en catálogo →</a>'
  },

  // ── NEW ──
  {
    keywords: ['nuevo', 'nueva', 'new', 'novedad', 'reciente', 'lanzamiento', 'novedades'],
    response: '✨ ¡Sección <strong>NEW</strong> — lo más reciente de Delicias Snack!<br><br>🥞 <strong>Crepas</strong> — $50 MXN<br>Dulce rellena de chocolate, fresa o plátano.<br><br>🧀 <strong>Nachos</strong> — $45 MXN<br>Con queso derretido y jalapeños.<br><br>🍬 <strong>Bolis Gourmet</strong> — $23 MXN<br>Artesanales de sabores variados.<br><br>👉 <a href="productos.html#new" style="color:#ff82aa;font-weight:800;">Ver novedades →</a>'
  },
  {
    keywords: ['crepa', 'crepas', 'crepe', 'crepes'],
    response: '🥞 <strong>Crepas</strong> — $50 MXN<br><br>Crepa dulce rellena a tu elección:<br>• 🍫 Chocolate<br>• 🍓 Fresa<br>• 🍌 Plátano<br><br>¡Preparadas al momento! 😋<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Pedir ahora →</a>'
  },
  {
    keywords: ['boli', 'bolis', 'gourmet'],
    response: '🍬 <strong>Bolis Gourmet</strong> — $23 MXN<br><br>Bolis artesanales de sabores variados, preparados con ingredientes de calidad. ¡El más económico del menú!<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Ver catálogo →</a>'
  },

  // ── PRECIOS ──
  {
    keywords: ['precio', 'precios', 'cuanto', 'cuánto', 'costo', 'vale', 'cuestan', 'cuánto cuesta'],
    response: '💰 Nuestros precios son muy accesibles:<br><br>• 🔻 Más económico: Bolis Gourmet — <strong>$23 MXN</strong><br>• 🔺 Más completo: Combo Alitas 2.0 — <strong>$85 MXN</strong><br>• 📊 Promedio del menú: ~$45-50 MXN<br><br>¡Todo preparado al momento con ingredientes frescos!<br><br>👉 <a href="productos.html" style="color:#ff82aa;font-weight:800;">Ver todos los precios →</a>'
  },

  // ── PEDIDO ──
  {
    keywords: ['pedir', 'pedido', 'orden', 'ordenar', 'comprar', 'como pido', 'cómo pido', 'quiero pedir', 'hacer pedido'],
    response: '📲 ¡Hacer tu pedido es muy fácil! Tienes 2 opciones:<br><br><strong>Opción 1 — Desde nuestra tienda online:</strong><br>1️⃣ Ve a <a href="productos.html" style="color:#ff82aa;font-weight:800;">nuestra oferta →</a><br>2️⃣ Agrega productos al carrito 🛒<br>3️⃣ Haz clic en <em>"Proceder al pago"</em><br>4️⃣ Llena tus datos (nombre, dirección, teléfono)<br>5️⃣ Se descargará tu PDF y te redirigirá a WhatsApp ✅<br><br><strong>Opción 2 — Directo por WhatsApp:</strong><br>📱 <a href="https://wa.me/7731879002?text=Hola!%20Quiero%20hacer%20un%20pedido%20😊" target="_blank" style="color:#25d366;font-weight:800;">Escribir al +52 773 187 90 02 →</a><br><br>Te confirmamos tu pedido y coordiamos el pago y entrega. 🎉'
  },
  {
    keywords: ['carrito', 'agregar', 'como agrego', 'cómo agrego', 'como compro', 'cómo compro'],
    response: '🛒 Para agregar productos al carrito:<br><br>1️⃣ Ve a <a href="productos.html" style="color:#ff82aa;font-weight:800;">Oferta / Catálogo →</a><br>2️⃣ Busca el producto que quieres<br>3️⃣ Haz clic en el botón <strong>"+ Agregar"</strong><br>4️⃣ Se sumará al carrito (ícono 🛒 en la barra)<br>5️⃣ Puedes seguir agregando más productos<br>6️⃣ Cuando estés listo, haz clic en el carrito y luego en <strong>"Proceder al pago"</strong>'
  },

  // ── PAGO ──
  {
    keywords: ['pago', 'pagar', 'como pago', 'cómo pago', 'efectivo', 'transferencia', 'metodo de pago', 'método de pago'],
    response: '💳 El proceso de pago es sencillo:<br><br>1. Completa tu pedido en la tienda<br>2. Se generará un <strong>PDF con tu comprobante</strong> 📄<br>3. Te redirigiremos a <strong>WhatsApp</strong> con el detalle 📱<br>4. Ahí coordinamos contigo el método de pago<br><br>Métodos disponibles:<br>• 💵 Efectivo<br>• 📲 Transferencia / OXXO Pay<br>• 💬 Lo que acordemos por WhatsApp<br><br>¿Tienes dudas? <a href="https://wa.me/7731879002" target="_blank" style="color:#25d366;font-weight:800;">Escríbenos →</a>'
  },

  // ── DELIVERY / ENVÍO ──
  {
    keywords: ['envio', 'envío', 'entrega', 'delivery', 'domicilio', 'llevan', 'mandan', 'reparto'],
    response: '🚀 Información de entrega:<br><br>📍 Estamos en <strong>Calle 21 de marzo L2, Col. La Amistad</strong><br>⏱️ El tiempo de entrega depende de tu zona — lo coordinamos por WhatsApp<br>💬 Escríbenos para verificar cobertura en tu domicilio<br><br><a href="https://wa.me/7731879002?text=Hola!%20Quiero%20saber%20si%20tienen%20delivery%20a%20mi%20zona" target="_blank" style="color:#25d366;font-weight:800;">📱 Preguntar por cobertura →</a>'
  },

  // ── UBICACIÓN Y HORARIO ──
  {
    keywords: ['horario', 'hora', 'abierto', 'cerrado', 'disponible', 'cuando abren', 'cuándo abren', 'atienden'],
    response: '🕐 <strong>Horario de atención:</strong><br><br>📅 Lunes a Domingo<br>⏰ 11:00 a.m. — 9:30 p.m.<br><br>¡Abrimos todos los días! 🎉<br>Los pedidos por WhatsApp los recibimos dentro del horario.'
  },
  {
    keywords: ['donde', 'dónde', 'ubicacion', 'ubicación', 'direccion', 'dirección', 'como llego', 'cómo llego', 'mapa', 'local'],
    response: '📍 <strong>Nuestra ubicación:</strong><br><br>🗺️ Calle 21 de marzo L2, sobre carretera<br>Colonia La Amistad<br><br>👉 <a href="contacto.html" style="color:#ff82aa;font-weight:800;">Ver mapa y cómo llegar →</a><br>📲 <a href="https://www.google.com/maps/dir/?api=1&destination=Calle+21+de+marzo+L2+Colonia+La+Amistad+Hidalgo+Mexico" target="_blank" style="color:#4285f4;font-weight:800;">Abrir en Google Maps →</a>'
  },

  // ── CONTACTO ──
  {
    keywords: ['contacto', 'telefono', 'teléfono', 'whatsapp', 'correo', 'email', 'comunicar', 'hablar'],
    response: '📞 <strong>Canales de contacto:</strong><br><br>💬 <strong>WhatsApp:</strong> <a href="https://wa.me/7731879002" target="_blank" style="color:#25d366;font-weight:800;">+52 773 187 90 02 →</a><br>📧 <strong>Gmail:</strong> <a href="mailto:dlicias.ac@gmail.com" style="color:#ea4335;font-weight:800;">dlicias.ac@gmail.com</a><br>📸 <strong>Instagram:</strong> <a href="https://www.instagram.com/dlicias.ofcc" target="_blank" style="color:#e1306c;font-weight:800;">@dlicias.ofcc →</a><br>🎵 <strong>TikTok:</strong> <a href="https://www.tiktok.com/@dlicias8" target="_blank" style="color:#69c9d0;font-weight:800;">@dlicias8 →</a><br><br>👉 <a href="contacto.html" style="color:#ff82aa;font-weight:800;">Ver página de contacto →</a>'
  },
  {
    keywords: ['instagram', 'ig', 'insta'],
    response: '📸 ¡Síguenos en Instagram!<br><br><a href="https://www.instagram.com/dlicias.ofcc" target="_blank" style="color:#e1306c;font-weight:800;">@dlicias.ofcc →</a><br><br>Publicamos promos, novedades del menú y detrás de cámaras. ¡No te lo pierdas! 🎉'
  },
  {
    keywords: ['facebook', 'fb', 'face'],
    response: '👍 ¡Encuéntranos en Facebook!<br><br><a href="https://www.facebook.com/share/187Cw2PSW8" target="_blank" style="color:#1877f2;font-weight:800;">Delicias Snack en Facebook →</a><br><br>Publicamos menús del día y avisos importantes.'
  },
  {
    keywords: ['tiktok', 'tik tok', 'tik'],
    response: '🎵 ¡Estamos en TikTok!<br><br><a href="https://www.tiktok.com/@dlicias8" target="_blank" style="color:#69c9d0;font-weight:800;">@dlicias8 →</a><br><br>Videos del menú, preparaciones y mucho contenido divertido. 🍟'
  },

  // ── ALÉRGENOS / INGREDIENTES ──
  {
    keywords: ['alergeno', 'alérgeno', 'gluten', 'lactosa', 'vegano', 'vegetariano', 'ingrediente', 'ingredientes'],
    response: '🌿 Para consultas sobre ingredientes específicos, alergias o restricciones alimenticias, te recomendamos preguntarnos directamente:<br><br>💬 <a href="https://wa.me/7731879002?text=Hola!%20Tengo%20una%20pregunta%20sobre%20ingredientes" target="_blank" style="color:#25d366;font-weight:800;">Preguntar por WhatsApp →</a><br><br>¡Con gusto te orientamos para que disfrutes sin preocupaciones! 😊'
  },

  // ── AGRADECIMIENTOS ──
  {
    keywords: ['gracias', 'thanks', 'excelente', 'perfecto', 'genial', 'bien', 'de nada', 'ok', 'listo'],
    response: '¡Con mucho gusto! 💗 Fue un placer ayudarte.<br><br>Recuerda que puedes escribirnos cuando quieras. ¡Que disfrutes tus <strong>Delicias Snack</strong>! 🍟🥤😋'
  },

  // ── DESPEDIDA ──
  {
    keywords: ['adios', 'adiós', 'bye', 'hasta luego', 'chao', 'chau', 'nos vemos'],
    response: '¡Hasta pronto! 👋 Recuerda que estamos aquí cuando quieras.<br><br>¡Que tengas un excelente día! 🌟 — <em>DeliBot</em>'
  },

  // ── PROMOCIONES ──
  {
    keywords: ['descuento', 'oferta', 'promocion', 'promoción', 'cupon', 'cupón', 'promo', 'descuentos'],
    response: '🎉 ¡Síguenos en redes para no perderte ninguna promo!<br><br>📸 <a href="https://www.instagram.com/dlicias.ofcc" target="_blank" style="color:#e1306c;font-weight:800;">Instagram →</a><br>👍 <a href="https://www.facebook.com/share/187Cw2PSW8" target="_blank" style="color:#1877f2;font-weight:800;">Facebook →</a><br><br>También puedes preguntarnos directamente por WhatsApp si hay alguna promo disponible hoy 🛒'
  },

];

/* =====================================================
   RESPUESTAS POR DEFECTO
===================================================== */
const DEFAULT_RESPONSES = [
  '🤔 Hmm, no estoy seguro de entenderte. ¿Puedes intentar con palabras como: <strong>alitas, frappé, pedido, precio, horario, ubicación</strong> o <strong>WhatsApp</strong>?',
  '📝 No encontré esa info. Prueba preguntando sobre nuestro menú, cómo hacer un pedido o dónde estamos ubicados. ¡O escríbenos directo! <a href="https://wa.me/7731879002" target="_blank" style="color:#25d366;font-weight:800;">WhatsApp →</a>',
  '💬 Esa pregunta se me escapa un poco 😅. Para ayudarte mejor, escríbenos por <a href="https://wa.me/7731879002" target="_blank" style="color:#25d366;font-weight:800;">WhatsApp al +52 773 187 90 02 →</a>',
];

/* =====================================================
   LÓGICA DEL CHATBOT
===================================================== */
let botInitialized = false;

function toggleChatbot() {
  const win = document.getElementById('chatbot-window');
  if (!win) return;
  const isOpen = win.classList.toggle('open');

  if (isOpen && !botInitialized) {
    botInitialized = true;
    setTimeout(() => addBotMessage('¡Hola! 👋 Soy <strong>DeliBot</strong>, tu asistente de <strong>Delicias Snack</strong>. ¿En qué te ayudo hoy?'), 300);
    setTimeout(() => addBotMessage('Puedes preguntarme sobre:<br>🍗 Alitas &nbsp;|&nbsp; 🧋 Frappés &nbsp;|&nbsp; 🍿 Snacks<br>💰 Precios &nbsp;|&nbsp; 📦 Pedidos &nbsp;|&nbsp; 📍 Ubicación'), 900);
    setTimeout(() => addBotMessage('O escríbeme directamente lo que se te antoja 😋'), 1600);
  }
}

function addBotMessage(text) {
  const messages = document.getElementById('chatbot-messages');
  if (!messages) return;
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.innerHTML = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function addUserMessage(text) {
  const messages = document.getElementById('chatbot-messages');
  if (!messages) return;
  const div = document.createElement('div');
  div.className = 'chat-msg user';
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function getBotResponse(userMsg) {
  // Normalizar: minúsculas + quitar acentos
  const msg = userMsg.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  for (const faq of FAQ_RESPONSES) {
    if (faq.keywords.some(kw =>
      msg.includes(kw.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))
    )) {
      return faq.response;
    }
  }
  return DEFAULT_RESPONSES[Math.floor(Math.random() * DEFAULT_RESPONSES.length)];
}

function sendChat() {
  const input = document.getElementById('chatbot-input');
  if (!input || !input.value.trim()) return;

  const msg = input.value.trim();
  input.value = '';
  addUserMessage(msg);

  // Typing indicator
  const messages = document.getElementById('chatbot-messages');
  const typing = document.createElement('div');
  typing.className = 'chat-msg bot typing-indicator';
  typing.innerHTML = '<span>·</span><span>·</span><span>·</span>';
  typing.style.cssText = 'font-size:22px;letter-spacing:6px;padding:10px 16px;';
  if (messages) {
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;
  }

  setTimeout(() => {
    if (typing.parentNode) typing.remove();
    addBotMessage(getBotResponse(msg));
  }, 700 + Math.random() * 500);
}

function chatEnter(e) {
  if (e.key === 'Enter') sendChat();
}