# 🍿 Delicias Snack — Proyecto Web Completo

> **Materia:** Mercadotecnia Digital  
> **Proyecto:** Sitio web corporativo + ecommerce simulado  
> **Tecnologías:** HTML5, CSS3, JavaScript Vanilla + SQL Server

---

## 📋 Descripción del Proyecto

**Delicias Snack** es un proyecto web completo, funcional y responsivo para una marca de snacks, antojitos mexicanos y bebidas naturales. El sitio está orientado a **mamás de familia y jóvenes universitarios**, con un diseño moderno, juvenil y profesional.

---

## 🗂️ Estructura de Archivos

```
delicias-snack/
├── index.html          → Página de inicio
├── nosotros.html       → Quiénes Somos
├── productos.html      → Catálogo y Oferta
├── contacto.html       → Contacto y Formulario de Leads
├── blog.html           → Blog de contenidos
├── assets/
│   ├── css/
│   │   ├── global.css      → Estilos globales (navbar, footer, botones, componentes)
│   │   ├── index.css       → Estilos página de inicio
│   │   ├── nosotros.css    → Estilos quiénes somos
│   │   ├── productos.css   → Estilos catálogo y galería
│   │   ├── contacto.css    → Estilos contacto
│   │   └── blog.css        → Estilos blog
│   ├── js/
│   │   ├── global.js       → Funciones globales (navbar, carrito, modal, toast)
│   │   ├── index.js        → Lógica página de inicio (carrusel, productos, testimonios)
│   │   ├── productos.js    → Catálogo con filtros y búsqueda
│   │   ├── carrito.js      → Módulo de carrito de compras
│   │   └── chatbot.js      → Chatbot funcional DeliBot
│   └── img/
│       └── qr-code.svg     → Código QR del sitio web
└── sql/
    └── DeliciasSnack_Database.sql  → Script SQL Server completo
```

---

## 🚀 Instrucciones de Uso

### Sitio Web

1. **Descarga** el archivo ZIP y extrae su contenido
2. **Abre** `index.html` en cualquier navegador moderno (Chrome, Firefox, Edge, Safari)
3. **Navega** entre las páginas usando el menú superior
4. No requiere servidor web ni instalación adicional

> 💡 **Recomendación:** Usa el Live Server de VS Code para la mejor experiencia, o abre directamente en el navegador.

### Base de Datos SQL Server

1. Abre **SQL Server Management Studio (SSMS)**
2. Conecta a tu instancia de SQL Server
3. Abre el archivo `sql/DeliciasSnack_Database.sql`
4. Ejecuta el script completo con **F5** o el botón "Execute"
5. Se creará la base de datos `DeliciasSnackDB` con todas las tablas y datos de prueba

---

## ✅ Checklist de Rúbrica

### 1. Estructura del Sitio
- [x] Logotipo SVG tipográfico
- [x] Identidad corporativa clara
- [x] Hero section con CTA
- [x] Carrusel de imágenes (4 slides, autoplay)
- [x] Banners publicitarios (3 formatos)
- [x] Historia del negocio con storytelling
- [x] Misión, Visión y Valores
- [x] Catálogo por categorías (Antojitos, Bebidas, Snacks, New)
- [x] Galería de imágenes (8 fotos con overlay)
- [x] Redes sociales (Instagram, Facebook, TikTok, WhatsApp)
- [x] WhatsApp con link directo
- [x] Teléfono con link tel://
- [x] Dirección física
- [x] Mapa integrado (Google Maps embed)
- [x] Formulario de captación de leads (con validaciones)
- [x] CTA de venta y suscripción

### 2. Marketing Digital
- [x] **15 palabras clave SEO** integradas en el contenido:
  1. snacks saludables
  2. comida rápida
  3. antojitos mexicanos
  4. bebidas naturales
  5. delivery
  6. tienda online
  7. ecommerce
  8. marketing digital
  9. experiencia de usuario
  10. branding
  11. posicionamiento web
  12. redes sociales
  13. promociones
  14. ventas online
  15. conversión de clientes
- [x] Banners publicitarios (3 formatos: oferta, nuevo, delivery)
- [x] Pop-up promocional con captación de email

### 3. Contenido Multimedia
- [x] Video incrustado (YouTube embed) en página Inicio
- [x] Storytelling emocional narrativo (timeline en Nosotros)

### 4. Funcionalidades Extra (JS)
- [x] **Carrito de compras** — Añadir, eliminar, persistencia en sessionStorage
- [x] **Simulación de pago** — Formulario con validaciones (tarjeta 16 dígitos, CVV, fecha)
- [x] **Blog** — Con filtros por categoría, búsqueda en tiempo real
- [x] **Testimonios** — Storyscaping con cards dinámicas
- [x] **Chatbot DeliBot** — Respuestas a preguntas frecuentes con tipeo animado

### 5. Responsive Design
- [x] Adaptable a móvil, tablet y desktop
- [x] Flexbox y CSS Grid
- [x] Menú hamburguesa para móviles
- [x] Animaciones CSS (float, hover, fade, slide, pulse)
- [x] Scroll reveal con IntersectionObserver

### 6. Base de Datos SQL Server
- [x] Base de datos `DeliciasSnackDB`
- [x] Tablas: Categorias, Productos, Usuarios, Leads, Pedidos, DetallePedido, Testimonios, Blog
- [x] Llaves primarias (IDENTITY)
- [x] Llaves foráneas con CONSTRAINT
- [x] Campos de auditoría: FechaCreacion, Activo, CreadoPor
- [x] Vistas útiles
- [x] Stored Procedures
- [x] Datos de prueba

### 7. Código QR
- [x] Imagen QR SVG en `/assets/img/qr-code.svg`
- [x] Apunta a `www.deliciassnack.mx`
- [x] Integrado en footer y página de contacto

### 8. Entregables Técnicos
- [x] index.html, nosotros.html, productos.html, contacto.html, blog.html
- [x] CSS separado por página + global.css
- [x] JS separado: global.js, index.js, productos.js, carrito.js, chatbot.js
- [x] Script SQL Server ejecutable
- [x] README con instrucciones

### 9. Calidad Académica
- [x] Textos bien redactados en español
- [x] Diseño moderno y juvenil
- [x] Enfoque en mercadotecnia digital
- [x] Paleta de colores oficial: #ff82aa, #ffe181, #83e0ff, #d1ff82, #e2b5f8
- [x] Tipografías: Fredoka One (display) + Nunito (cuerpo)

---

## 🎨 Paleta de Colores

| Variable      | Hex       | Uso                    |
|--------------|-----------|------------------------|
| Rosa suave   | `#ff82aa` | Color principal, CTA   |
| Amarillo     | `#ffe181` | Acentos, banners       |
| Azul claro   | `#83e0ff` | Secciones frías        |
| Verde claro  | `#d1ff82` | Badges, categorías     |
| Lila         | `#e2b5f8` | Gradientes, tags       |

---

## 🌐 Compatibilidad

| Navegador | Soporte |
|-----------|---------|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Edge 90+ | ✅ |
| Safari 14+ | ✅ |
| Opera 76+ | ✅ |

---

## 📱 Breakpoints Responsive

| Dispositivo | Ancho    |
|-------------|----------|
| Mobile      | < 600px  |
| Tablet      | 600–900px |
| Desktop     | > 900px  |

---

## 💡 Notas para Replicar en Wix u Odoo

### En Wix:
1. Crear sitio nuevo con tema en blanco
2. Replicar la estructura de secciones: Hero → Categorías → Productos → Testimonios → CTA
3. Usar la paleta de colores proporcionada
4. Importar productos mediante el módulo de ecommerce de Wix
5. Conectar formularios con Wix Forms y activar CRM

### En Odoo:
1. Instalar módulos: Website, eCommerce, CRM, Blog
2. Crear las categorías de productos: Antojitos, Bebidas, Snacks, New
3. Importar productos con el CSV generado desde la base de datos SQL
4. Configurar el tema y aplicar la paleta corporativa
5. Activar Live Chat (equivalente al chatbot)
6. Configurar formularios de captación de leads en CRM

---

## 👥 Créditos

- **Imágenes:** Unsplash (unsplash.com) — Uso libre
- **Fuentes:** Google Fonts (Fredoka One + Nunito)
- **Iconos:** Emojis nativos del sistema

---

*© 2024 Delicias Snack — Proyecto académico para Mercadotecnia Digital*
