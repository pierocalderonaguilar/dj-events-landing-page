<div align="center">

# 🎧 DJ SPENZ — Landing Page de Servicios para DJ y Eventos

**Sitio web one‑page para un DJ profesional, con sistema de reservas guiado, cotización dinámica y calendario de disponibilidad.**

`HTML5` · `CSS3` · `JavaScript (Vanilla)` · `Diseño Responsive` · `Sin frameworks`

</div>

---

## 📖 Descripción

**DJ SPENZ** es una landing page de una sola página (*single‑page*) orientada a la promoción y contratación de un DJ profesional con base en Lima, Perú. El sitio está construido íntegramente con tecnologías web nativas (HTML, CSS y JavaScript puro), **sin dependencias de frameworks ni librerías de build**, lo que lo hace ligero, rápido y fácil de desplegar en cualquier hosting estático.

El proyecto va más allá de una landing estática tradicional: incorpora un **asistente de reserva en 3 pasos** con calculadora de cotización en tiempo real, un **calendario interactivo de disponibilidad** y una galería con pestañas, demostrando manejo de estado e interacción compleja únicamente con JavaScript nativo.

---

## ✨ Características

- **Pantalla de carga (loader)** animada con transición de salida.
- **Hero a pantalla completa** con layout dividido (sidebar + contenido), imagen de fondo con degradados y animaciones de entrada escalonadas.
- **Navegación dual:** barra superior fija + sidebar lateral, con menú hamburguesa y overlay en móvil.
- **Sección "Sobre Mí"** con imagen, insignia de experiencia y etiquetas de especialidades.
- **Grid de géneros musicales** (8 categorías) con efectos hover.
- **Galería con pestañas** (Fotos & Videos / TikTok / Testimonios) que alternan contenido sin recargar.
- **Lightbox** para visualización ampliada de las imágenes de la galería.
- **Carrusel de testimonios** responsive, que ajusta automáticamente las tarjetas visibles según el ancho de pantalla (1 / 2 / 3).
- **Asistente de reserva en 3 pasos** (Datos → Calendario → Pago) con validación de campos por paso.
- **Calculadora de cotización dinámica:** el precio se actualiza en vivo según horas e invitados, incluyendo cálculo de adelanto (30%).
- **Calendario interactivo de disponibilidad** con estados (disponible / pendiente / reservado), navegación entre meses y bloqueo de fechas pasadas.
- **Selección de método de pago** (Yape, Plin, Mercado Pago, crédito, débito) y resumen de reserva.
- **Animaciones de aparición al hacer scroll** mediante `IntersectionObserver`.
- **Scroll suave** entre secciones a través de enlaces ancla.
- **Botón flotante de WhatsApp** con mensaje predefinido y enlaces de contacto directo.
- **Diseño totalmente responsive** con breakpoints en 1200px, 900px y 600px.

> ℹ️ El calendario y el envío de la reserva funcionan como una **simulación en el front‑end** (los estados del calendario se generan localmente y la confirmación muestra un mensaje de éxito sin backend). Es una demostración de la interfaz y la lógica de cliente.

---

## 🛠️ Tecnologías utilizadas

| Categoría | Tecnología |
|-----------|-----------|
| **Estructura** | HTML5 semántico |
| **Estilos** | CSS3 — Variables (Custom Properties), CSS Grid, Flexbox, `clamp()`, animaciones y `@keyframes`, `backdrop-filter` |
| **Lógica** | JavaScript ES6+ (Vanilla, sin frameworks) — `IntersectionObserver`, manipulación del DOM, manejo de eventos |
| **Tipografías** | Google Fonts: *Inter*, *Bebas Neue*, *Space Grotesk* |
| **Iconografía** | Font Awesome 6.5.1 (CDN) |
| **Integraciones** | Enlaces directos a WhatsApp (`wa.link`) y TikTok |

**Sin dependencias de Node, sin proceso de build, sin gestor de paquetes.** Todo el sitio se ejecuta abriendo un único archivo HTML.

---

## 🏗️ Arquitectura

El proyecto sigue una arquitectura **clásica de tres capas separadas por responsabilidad**, sin frameworks:

```
┌─────────────────────────────────────────────┐
│                 index.html                   │
│   Estructura y contenido semántico (vistas)  │
└───────────────┬─────────────────┬────────────┘
                │                 │
        ┌───────▼──────┐   ┌──────▼────────┐
        │  styles.css  │   │   main.js     │
        │  Presentación│   │   Lógica e    │
        │  y responsive│   │   interacción │
        └──────────────┘   └───────────────┘
```

- **Capa de presentación (`index.html`):** marcado semántico organizado por secciones (`hero`, `about`, `genres`, `gallery`, `booking`, `contact`, `footer`).
- **Capa de estilos (`styles.css`):** sistema de diseño centralizado mediante variables CSS (`:root`) para colores, fondos y bordes; estilos modulares por componente y media queries al final.
- **Capa de comportamiento (`main.js`):** módulos funcionales independientes (loader, navegación, reveal on scroll, pestañas, lightbox, carrusel, cotizador, asistente de reserva y calendario), enlazados al DOM por `id`/clase.

El estado de la aplicación (paso actual del asistente, fecha seleccionada, método de pago, mes del calendario) se mantiene en variables del cliente, sin librerías de gestión de estado.

---

## 📂 Estructura de carpetas

```
PAGINA_DJ/
└── DJ_ZENS/
    ├── index.html            # Documento principal (única página)
    ├── css/
    │   └── styles.css        # Hoja de estilos completa + responsive
    ├── js/
    │   └── main.js           # Lógica e interactividad del sitio
    └── img/                  # Recursos gráficos
        ├── 1.png                            # Fondo del hero / thumbnail del mix
        ├── iconopeque-removebg-preview.png  # Logotipo
        ├── sobremi.jpeg                     # Foto sección "Sobre Mí"
        └── qr.jpeg                          # Código QR de contacto
```

---

## 🚀 Instalación

El proyecto **no requiere instalación de dependencias ni compilación**. Basta con clonar el repositorio:

```bash
git clone https://github.com/<tu-usuario>/PAGINA_DJ.git
cd PAGINA_DJ/DJ_ZENS
```

### Opción 1 — Abrir directamente
Abre `DJ_ZENS/index.html` en cualquier navegador moderno.

### Opción 2 — Servidor local (recomendado)
Para evitar restricciones de rutas relativas, sirve la carpeta con un servidor estático:

```bash
# Con Python 3
cd DJ_ZENS
python -m http.server 8000

# Con Node.js
npx serve DJ_ZENS
```

Luego visita `http://localhost:8000`.

---

## 💻 Uso

1. **Explora las secciones** desde la navegación superior o el sidebar lateral.
2. En **Galería**, alterna entre las pestañas *Fotos & Videos*, *TikTok* y *Testimonios*; haz clic en cualquier foto para abrirla en el lightbox.
3. En **Reservas**:
   - **Paso 1 — Datos:** completa el formulario; la **cotización se calcula automáticamente** según horas e invitados.
   - **Paso 2 — Calendario:** navega entre meses y selecciona una fecha disponible (marcada en verde).
   - **Paso 3 — Pago:** elige un método de pago, revisa el resumen y confirma la reserva.
4. Usa el **botón flotante de WhatsApp** o el QR de la sección Contacto para una comunicación directa.

---

## 📸 Capturas de pantalla

> Coloca tus capturas en una carpeta `docs/screenshots/` y actualiza las rutas.

| Hero / Inicio | Reservas (Asistente) |
|:---:|:---:|
| ![Hero](docs/screenshots/hero.png) | ![Reservas](docs/screenshots/reservas.png) |

| Galería & Testimonios | Calendario de disponibilidad |
|:---:|:---:|
| ![Galería](docs/screenshots/galeria.png) | ![Calendario](docs/screenshots/calendario.png) |

---

## 🔮 Mejoras futuras

- **Conectar el formulario a un backend** o servicio (por ejemplo, un endpoint de correo o una API) para persistir reservas reales en lugar de simularlas.
- **Calendario con disponibilidad real** alimentado desde una base de datos, sustituyendo la generación aleatoria de estados.
- **Integración de pasarela de pago** real (Mercado Pago, Yape API) para el adelanto del 30%.
- **Optimización de imágenes** (formato WebP, `loading="lazy"`, `srcset`) y alojamiento local de las imágenes de la galería actualmente enlazadas de forma externa.
- **Accesibilidad (a11y):** roles ARIA en pestañas, lightbox y asistente; navegación por teclado y `:focus-visible`.
- **SEO:** metadatos Open Graph/Twitter Card, `sitemap.xml` y datos estructurados (`schema.org/MusicGroup` o `LocalBusiness`).
- **Refactor del CSS** hacia archivos por componente o uso de capas (`@layer`), y extracción de los estilos inline del HTML.
- **Modo de reducción de movimiento** (`prefers-reduced-motion`) para las animaciones.

---

## 🎯 Competencias técnicas demostradas

- **Maquetación avanzada con CSS Grid y Flexbox**, incluyendo layouts asimétricos (hero dividido) y grids responsive multi‑columna.
- **Sistema de diseño con variables CSS** y una paleta coherente reutilizada en todo el proyecto.
- **JavaScript nativo sin frameworks:** manejo del DOM, eventos, y manejo de estado en componentes interactivos (asistente multipaso, carrusel, calendario).
- **Lógica de negocio en el cliente:** cálculo dinámico de cotizaciones y adelantos, validación de formularios por pasos.
- **Generación dinámica de UI:** renderizado del calendario desde JavaScript, con manejo de fechas (`Date`), meses y estados.
- **APIs del navegador:** `IntersectionObserver` para animaciones eficientes al hacer scroll.
- **Diseño responsive mobile‑first** con múltiples breakpoints y patrones de navegación adaptativos (sidebar deslizante + overlay).
- **Animaciones y micro‑interacciones** con `@keyframes`, transiciones y `cubic-bezier`.
- **Enfoque en rendimiento:** sitio estático sin dependencias pesadas, con `preconnect` a fuentes y carga de scripts diferida (`defer`).

---

## 👤 Autor

**Piero Calderón Aguilar**
*Ingeniero de Sistemas*

---

<div align="center">

⭐ Si este proyecto te resulta útil o interesante, considera darle una estrella.

</div>
