# 📊 Reporte Técnico — Proyecto DJ SPENZ

**Evaluado por:** Senior Frontend Developer
**Fecha:** 22 de junio de 2026
**Alcance:** `index.html` (323 líneas), `css/styles.css` (588 líneas), `js/main.js` (199 líneas) + 13 imágenes.

---

## 1. Calidad del proyecto

**Valoración general: 8 / 10 — Sólido y profesional.**

Es un proyecto **notablemente completo para estar construido solo con HTML, CSS y JavaScript nativo**. La calidad destaca en:

| Aspecto | Valoración | Comentario |
|---------|:---:|------------|
| **Diseño visual** | ⭐⭐⭐⭐⭐ | Estética coherente, moderna y de nivel comercial. Excelente jerarquía tipográfica y uso del color. |
| **Responsive** | ⭐⭐⭐⭐⭐ | Tres breakpoints bien definidos; patrones adaptativos correctos (sidebar deslizante, grids colapsables). |
| **Arquitectura CSS** | ⭐⭐⭐⭐ | Variables centralizadas, organización por componentes. Penalizado por estilos inline. |
| **JavaScript** | ⭐⭐⭐⭐ | Código limpio, modular y funcional. Buen uso de `IntersectionObserver` y manejo de estado. |
| **Semántica HTML** | ⭐⭐⭐⭐ | Uso correcto de `<section>`, `<nav>`, `<footer>`, `<aside>`. |
| **Accesibilidad** | ⭐⭐ | Faltan roles ARIA, `alt` en algunos elementos y navegación por teclado. |
| **Rendimiento** | ⭐⭐⭐ | Ligero, pero penalizado por imágenes externas y falta de `lazy-loading`. |

**Lo más valioso:** la interactividad real. El asistente de reserva multipaso, la calculadora de cotización en vivo y el calendario generado dinámicamente demuestran competencia genuina en JavaScript, no solo maquetación.

---

## 2. Problemas encontrados

### 🔴 Importantes

1. **Archivos innecesarios — 9 de 13 imágenes no se usan.**
   Solo se referencian `1.png`, `iconopeque-removebg-preview.png`, `sobremi.jpeg` y `qr.jpeg`.
   **Sin usar:** `dj-spenz.png`, `iconopeque.png`, `jore.png`, `LOGO.png`, `LOGOREAL.png`, `Pasted image.png`, `posible2.png`, `posible22.png`, `posibleportada1.jpg`.
   → Inflan el repositorio y confunden. Además, `Pasted image.png` contiene un espacio en el nombre (mala práctica).

2. **Dependencia de imágenes externas (hotlinking).**
   Las 5 imágenes de la galería (`tab-fotos`) se cargan desde un dominio externo (`image.qwenlm.ai`). Si ese host cae o expira, la galería queda rota. **Deberían alojarse localmente.**

3. **Enlaces incorrectos o placeholder en la navegación.**
   - En la barra superior, el enlace etiquetado **"Instagram"** apunta en realidad a **TikTok**.
   - Los enlaces **"Spotify"** y **"YouTube"** (nav) e **Instagram/Spotify** (footer) apuntan a `#` (sin destino real).

### 🟡 Moderados

4. **CSS muerto (reglas definidas y nunca usadas):**
   `.logo-mark` (y sus `::before`/`::after`), `.sidebar-cta`, `.download-btn` están estilizadas pero no existen en el HTML. ~30 líneas eliminables.

5. **Imagen duplicada en la galería.**
   La misma URL se usa para dos tarjetas distintas ("Celebración Premium" y "Ceremonia de Ensueño"), reduciendo la sensación de contenido real.

6. **Estilos inline dispersos en el HTML.**
   Numerosos `style="..."` (en `section-head`, títulos de wizard, resúmenes, etc.) mezclan presentación y estructura, dificultando el mantenimiento.

7. **Funcionalidad simulada sin indicación clara para el usuario final.**
   El calendario genera disponibilidad con `Math.random()` y la reserva no se envía a ningún sitio (solo muestra un mensaje de éxito). Es válido como demo, pero conviene documentarlo (ya señalado en el README).

### 🟢 Menores

8. **Sin favicon** declarado.
9. **Validación de formulario básica con `alert()`** en lugar de feedback en línea junto al campo.
10. **Sin atributos de accesibilidad** (`aria-label`, `aria-selected`, `role="tablist"`, foco gestionado en el lightbox).
11. **Sin metadatos sociales** (Open Graph / Twitter Cards) pese a ser una página de marketing.
12. **El título del hero contiene un `.accent` documentado en CSS** (`.hero-main-title .accent`) que no se utiliza en el marcado actual.

---

## 3. Recomendaciones

**Prioridad alta (limpieza rápida, alto impacto):**
1. Eliminar las 9 imágenes sin uso del directorio `img/`.
2. Descargar y alojar localmente las imágenes de la galería; eliminar el hotlinking externo.
3. Corregir los enlaces sociales: apuntar "Instagram" al Instagram real (o renombrarlo a TikTok) y completar/ocultar los `#` de Spotify y YouTube.
4. Eliminar el CSS muerto (`.logo-mark`, `.sidebar-cta`, `.download-btn`).

**Prioridad media (calidad de código):**
5. Migrar los estilos inline a clases en `styles.css`.
6. Añadir `loading="lazy"` y formatos `WebP` a las imágenes; declarar un favicon.
7. Reemplazar las validaciones por `alert()` con mensajes en línea bajo cada campo.

**Prioridad baja (profesionalización):**
8. Añadir atributos ARIA y soporte de teclado en pestañas, carrusel y lightbox.
9. Incorporar metadatos Open Graph y datos estructurados (`schema.org/LocalBusiness`).
10. Soporte de `prefers-reduced-motion`.
11. Considerar conectar el formulario a un backend o servicio de correo para reservas reales.

---

## 4. Valor para portafolio profesional

**Veredicto: Excelente pieza de portafolio. Recomendado para publicar.** ✅

**Por qué suma valor:**
- **Demuestra dominio de fundamentos sin "esconderse" detrás de un framework.** Construir un asistente multipaso, un carrusel responsive y un calendario dinámico con JavaScript puro es más demostrativo de competencia real que muchos proyectos basados en plantillas.
- **Es un proyecto con propósito de negocio claro** (captación y reserva de clientes), no un simple ejercicio. Eso comunica visión de producto, no solo técnica.
- **El resultado visual es de nivel comercial**, lo que importa mucho para un perfil frontend: entra por los ojos en una revisión rápida de portafolio.
- **Es desplegable en segundos** (GitHub Pages, Netlify, Vercel) sin configuración, ideal para incluir un enlace de demo en vivo.

**Para maximizar su impacto antes de publicar:**
- Aplicar al menos las recomendaciones de **prioridad alta** (la limpieza de archivos e imágenes externas es lo que más delata "trabajo a medias" ante un revisor técnico).
- Publicar una **demo en vivo** y enlazarla desde el README.
- Añadir **capturas reales** en la sección correspondiente del README.

**Conclusión:** con una sesión de limpieza (eliminar archivos sobrantes, alojar imágenes localmente y corregir enlaces), este proyecto pasa de "muy bueno" a un **proyecto destacado** capaz de diferenciar el portafolio de un Frontend Developer junior/semi‑senior.

---

*Reporte basado exclusivamente en el código existente del proyecto.*
