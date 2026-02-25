/* ========== CHATBOT.JS ========== */

const BOT_NAME = 'DeliBot 🤖';

const FAQ_RESPONSES = [
  {
    keywords: ['hola', 'hello', 'buenos', 'hey', 'buenas', 'hi'],
    response: '¡Hola! 👋 Soy DeliBot, tu asistente de Delicias Snack. ¿En qué puedo ayudarte hoy? Puedo informarte sobre productos, pedidos, precios o delivery.'
  },
  {
    keywords: ['precio', 'precios', 'cuanto', 'cuánto', 'costo', 'vale', 'barato', 'caro'],
    response: '💰 Nuestros precios van desde $18 MXN hasta $80 MXN. ¡Tenemos opciones para todos los presupuestos! Visita nuestra sección de productos para ver el catálogo completo.'
  },
  {
    keywords: ['envio', 'envío', 'entrega', 'delivery', 'demora', 'tiempo', 'llega'],
    response: '🚀 ¡Tenemos delivery rápido! El tiempo de entrega es de 30 a 60 minutos en la CDMX. Envío GRATIS en pedidos mayores a $200 MXN. 📦'
  },
  {
    keywords: ['pago', 'tarjeta', 'efectivo', 'transferencia', 'paypal', 'oxxo'],
    response: '💳 Aceptamos tarjetas de débito/crédito (Visa, MC, Amex), transferencia bancaria, efectivo en OXXO y PayPal. Pago 100% seguro y encriptado.'
  },
  {
    keywords: ['antojito', 'antojitos', 'mexicano', 'auténtico'],
    response: '🌮 ¡Nuestros antojitos son increíbles! Tenemos papas enchiladas, tamarindo, frituras con chamoy y mucho más. ¡Recetas auténticas con ingredientes de primera calidad!'
  },
  {
    keywords: ['bebida', 'bebidas', 'agua', 'jugo', 'smoothie', 'natural'],
    response: '🥤 Contamos con bebidas naturales sin conservadores: aguas frescas, smoothies de frutas, jugos naturales y más. ¡Todas preparadas con ingredientes frescos del día!'
  },
  {
    keywords: ['snack', 'snacks', 'palomita', 'frutos', 'saludable'],
    response: '🍿 Nuestra sección de snacks incluye palomitas premium, mix de frutos secos, granolas y mucho más. ¡Snacks saludables que saben delicioso!'
  },
  {
    keywords: ['nuevo', 'nueva', 'new', 'novedad', 'reciente', 'lanzamiento'],
    response: '✨ ¡Tenemos emocionantes lanzamientos! Esta semana: Rollos de canela artesanales y Tostadas con aguacate. ¡No te los pierdas!'
  },
  {
    keywords: ['descuento', 'oferta', 'promocion', 'promoción', 'cupón', 'cupon'],
    response: '🎉 ¡Hay buenas noticias! Suscríbete a nuestro newsletter y obtén 10% OFF en tu primera compra. También tenemos Antojitos 2x1 ¡solo esta semana!'
  },
  {
    keywords: ['contacto', 'telefono', 'teléfono', 'whatsapp', 'correo', 'email'],
    response: '📞 Puedes contactarnos vía:\n• WhatsApp: +52 55 1234 5678\n• Email: hola@deliciassnack.mx\n• También visita nuestra página de Contacto para ver el formulario y el mapa.'
  },
  {
    keywords: ['gracias', 'thanks', 'excelente', 'perfecto', 'genial', 'increíble'],
    response: '¡Muchas gracias! 💗 Fue un placer ayudarte. Si tienes más preguntas, aquí estaré. ¡Que disfrutes tus Delicias Snack!'
  },
  {
    keywords: ['blog', 'articulo', 'artículo', 'receta', 'tips', 'consejo'],
    response: '📝 ¡Tenemos un blog con recetas, tips de alimentación saludable y noticias de la marca! Visita la sección "Blog" en el menú superior.'
  },
  {
    keywords: ['horario', 'hora', 'abierto', 'cerrado', 'disponible'],
    response: '⏰ Estamos disponibles de Lunes a Domingo de 8:00 AM a 10:00 PM. ¡Hacemos pedidos exprés hasta las 9:30 PM!'
  },
];

const DEFAULT_RESPONSES = [
  '¡Hmm! 🤔 No estoy seguro de entenderte. ¿Puedes preguntarme sobre precios, productos, delivery o contacto?',
  '📝 No encontré esa información. Prueba preguntando sobre: precios, envíos, antojitos, bebidas, snacks o promociones.',
  '💬 Interesante pregunta, pero no tengo esa información disponible. Escríbenos a hola@deliciassnack.mx para más detalles.',
];

let botInitialized = false;

function toggleChatbot() {
  const win = document.getElementById('chatbot-window');
  if (!win) return;
  const isOpen = win.classList.toggle('open');
  if (isOpen && !botInitialized) {
    botInitialized = true;
    setTimeout(() => addBotMessage('¡Hola! 👋 Soy <strong>DeliBot</strong>, tu asistente virtual de Delicias Snack. ¿En qué te puedo ayudar hoy?'), 300);
    setTimeout(() => addBotMessage('Puedes preguntarme sobre: 🌮 antojitos, 🥤 bebidas, 🍿 snacks, 💰 precios, 🚀 delivery o 🎁 promociones.'), 900);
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
  const msg = userMsg.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  for (const faq of FAQ_RESPONSES) {
    if (faq.keywords.some(kw => msg.includes(kw))) {
      return faq.response.replace(/\n/g, '<br>');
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
  typing.style.cssText = 'font-size:20px;letter-spacing:4px;';
  if (messages) { messages.appendChild(typing); messages.scrollTop = messages.scrollHeight; }

  setTimeout(() => {
    if (typing.parentNode) typing.remove();
    addBotMessage(getBotResponse(msg));
  }, 700 + Math.random() * 400);
}

function chatEnter(e) {
  if (e.key === 'Enter') sendChat();
}
