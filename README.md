# Yachay Ayacucho

Sitio de "Yachay Ayacucho": navbar flotante, hero editorial, sección de destacados (stats, evento con countdown, accesos rápidos), sección de lugares/mapa/rutas, footer, la página de catálogo "Lugares patrimoniales" (búsqueda, filtros, orden, paginación), la página de detalle de un lugar (galería con lightbox, comparador antes/ahora, reseñas, paneles de info/horarios/cómo llegar con QR), la página "Agenda cultural" (calendario mensual navegable, filtros por categoría, lista de eventos) y la página de detalle de un evento (banner, video lite-embed de YouTube, clima, lugar asociado, cómo llegar con Google Maps/Waze reales) — todo con modo oscuro real. Construido con React + Vite + Tailwind CSS + Framer Motion + lucide-react + qrcode.react + date-fns.

## Gestor de paquetes: pnpm

Este proyecto usa **pnpm** (no npm ni yarn). El `package.json` fija `"packageManager": "pnpm@9.15.0"`.

Si no tienes pnpm instalado globalmente, actívalo con Corepack (incluido en Node ≥16.13):

```bash
corepack enable
corepack prepare pnpm@9.15.0 --activate
```

## Instalación

```bash
pnpm install
```

Instala `react`, `react-dom`, `framer-motion`, `lucide-react` y las dependencias de Tailwind (`tailwindcss`, `postcss`, `autoprefixer`) ya declaradas en `package.json`, generando `pnpm-lock.yaml`. Tailwind ya está configurado (`tailwind.config.js`, `postcss.config.js`, `src/index.css`), no requiere pasos extra.

Si necesitas agregar de nuevo las dependencias de animación/iconos en otro proyecto:

```bash
pnpm add lucide-react framer-motion qrcode.react date-fns
```

## Correr en desarrollo

```bash
pnpm dev
```

Abre la URL que muestre Vite (por defecto `http://localhost:5173`).

## Build de producción

```bash
pnpm build
pnpm preview
```

## Estructura

```
src/
  context/
    ThemeContext.jsx        Estado global de modo oscuro (persistido en localStorage)
  hooks/
    useCountUp.js            Animación "count up" con requestAnimationFrame
  data/
    placeDetail.js            CATEDRAL_DETAIL (contenido completo) + buildGenericDetail(place)
    events.js                  EVENT_CATEGORIES (colores) + EVENTS + SPECIAL_RANGES (Semana Santa)
  pages/
    HomePage.jsx              Home: Hero + Highlights + PlacesSection
    PlacesPage.jsx             Catálogo "Lugares patrimoniales": búsqueda, filtros, orden, paginación
    PlaceDetailPage.jsx        Detalle de un lugar: galería, descripción, antes/ahora, reseñas, sidebar
    AgendaPage.jsx              Agenda cultural: calendario mensual + filtros + lista de eventos
    EventDetailPage.jsx         Detalle de un evento: banner, descripción, video, sidebar
  components/
    Logo.jsx                   Ícono (mapa + catedral + sol) y wordmark; props `variant` y `tagline`
    Navbar.jsx                  Navbar flotante, sticky, navegación entre páginas, idioma, tema
    MobileMenu.jsx               Drawer lateral para móvil
    ThemeSwitch.jsx               Switch deslizante sol/luna (usa ThemeContext)
    Hero.jsx                      Sección hero con capas (carrusel, degradado, contenido, ola)
    BackgroundCarousel.jsx        Carrusel de fondo con precarga y crossfade automático
    SearchBar.jsx                  Barra de búsqueda pill; decorativa (hero) o controlada (Lugares)
    Highlights.jsx                  Sección debajo del hero: compone Stats + Evento + Accesos
    StatsBar.jsx                     Tarjeta con 4 estadísticas (count-up al entrar en viewport)
    EventBanner.jsx                   Banner de evento destacado con countdown e imagen curva
    Countdown.jsx                      Contador regresivo funcional (useEffect + setInterval)
    QuickAccess.jsx                    Grid de 6 tarjetas de accesos rápidos
    PlacesSection.jsx                   Sección "lugares": FeaturedPlaces + MapPreview + ThematicRoutes
    FeaturedPlaces.jsx                   4 tarjetas de lugares destacados con favoritos
    MapPreview.jsx                        Preview de mapa no interactivo con pins posicionados
    ThematicRoutes.jsx                    4 tarjetas de rutas temáticas
    StarRating.jsx                         Estrellas llenas/media/vacías reutilizables
    Footer.jsx                             Footer oscuro: marca, enlaces, idioma, badges de tienda
    SocialIcons.jsx                         Redes sociales (Facebook/Instagram/YouTube/TikTok)
    StoreBadges.jsx                         Badges "Próximamente en App Store / Google Play"
    CategoryFilters.jsx                     Chips de categoría (scroll horizontal en móvil)
    SortDropdown.jsx                        Dropdown "Ordenar por" (Relevancia/Rating/Distancia/Precio)
    PlaceCard.jsx                           Tarjeta de lugar del catálogo (forwardRef para AnimatePresence)
    Pagination.jsx                          Paginación cliente con números y flechas prev/next
    Breadcrumb.jsx                          Migas de pan (Inicio / Lugares / [lugar])
    Gallery.jsx                             Galería con miniaturas + lightbox (portal a document.body)
    PlaceHeader.jsx                         Nombre, badges, rating y toggle de idioma del contenido
    Description.jsx                         Párrafos de descripción/historia
    BeforeAfter.jsx                         Comparador antes/ahora con slider arrastrable
    RatingSummary.jsx / ReviewCard.jsx / Reviews.jsx   Resumen de calificación + tarjetas de reseña
    InfoPanel.jsx / Schedule.jsx / HowToGetThere.jsx   Paneles del sidebar; HowToGetThere es genérico
                                             (mapImage/locationLabel/coords/shareUrl?) y lo reusan tanto
                                             el detalle de lugar (con QR) como el de evento (sin QR)
    EventCategoryFilters.jsx                Chips de categoría de evento (punto de color + label)
    Calendar.jsx / CalendarHeader.jsx / CalendarDay.jsx   Calendario mensual (date-fns, semana en lunes)
    EventList.jsx / EventRow.jsx            Lista de eventos derivada del array (forwardRef para AnimatePresence)
    SectionHeading.jsx                      Título de bloque reutilizable (barra dorada + ícono)
    EventDetailBanner.jsx                   Banner del evento con favorito/compartir (no confundir con
                                             EventBanner.jsx, el banner de countdown de la home)
    EventDetailHeader.jsx                   Nombre, toggle ES/EN, badge de categoría y rango de fechas
    EventVideo.jsx                          Embed "lite" de YouTube: miniatura + play, iframe solo al hacer clic
    WeatherPanel.jsx / AssociatedPlace.jsx  Paneles del sidebar del evento (clima, lugar asociado con "Ver lugar")
  App.jsx                                    Enrutamiento simple por estado (home / lugares / detalle / agenda / evento-detalle)
  main.jsx
  index.css
```

## Navegación entre páginas

El sitio no usa una librería de rutas: `App.jsx` guarda `page` (`"home"` | `"lugares"` | `"detalle"` | `"agenda"` | `"evento-detalle"`), `selectedPlace` y `selectedEvent` en estado, y se lo pasa a `<Navbar active={...} onNavigate={setPage} />`. Los enlaces "Inicio", "Lugares" y "Agenda" cambian ese estado (y hacen scroll al tope); "Mapa" y "Negocios" siguen como anclas placeholder porque esas páginas no existen todavía. Al hacer clic en una tarjeta de lugar (en `FeaturedPlaces` de la home o en `PlacesPage`) se llama `onOpenPlace(place)`, que guarda ese lugar y navega a `"detalle"`; al hacer clic en una fila de evento (en `EventList`) se llama `onOpenEvent(event)` y navega a `"evento-detalle"`. En ambos casos el botón de favorito hace `stopPropagation` para no disparar la navegación. Mientras se ve un detalle, el navbar mantiene resaltada la sección padre ("Lugares" o "Agenda") y el breadcrumb permite volver. El panel "Lugar asociado" del detalle de evento reutiliza el mismo `onOpenPlace` para saltar directo al lugar (p. ej. "Plaza de Armas").

## Modo oscuro

`ThemeContext` aplica la clase `dark` en `<html>` y persiste la preferencia en `localStorage` (con fallback a `prefers-color-scheme`). El `ThemeSwitch` del navbar/menú móvil lo alterna globalmente. **"Lugares patrimoniales" y la página de detalle tienen modo oscuro completo** (fondo, tarjetas, chips, dropdown, paginación, galería, paneles del sidebar — todo con tokens `navydark`/`dark:`). El resto del sitio (Hero, Highlights, PlacesSection) mantiene su estética cálida clara fija — solo el navbar reacciona al tema ahí —, ya que esas secciones se diseñaron sin variantes oscuras; esto es intencional y no se ve "roto": el navbar oscuro flota igual de bien sobre el hero claro.

## Props configurables

`<Hero images={[...]} interval={5500} />`
- `images`: URLs de fondo (por defecto, fotos reales de la Plaza Mayor/centro histórico de Huamanga vía Wikimedia Commons).
- `interval`: ms entre cada cambio automático del carrusel.

`<Highlights targetDate="2027-04-18T00:00:00" />` — fecha ISO del countdown del evento.

`<StatsBar stats={[...]} />`, `<QuickAccess cards={[...]} />`, `<EventBanner eyebrow title subtitle location targetDate image imageAlt />`, `<FeaturedPlaces places={[...]} onViewAll={fn} />`, `<MapPreview pins={[...]} mapImage="..." />`, `<ThematicRoutes routes={[...]} />` — datos y textos en arrays al inicio de cada componente.

`<PlacesPage places={[...]} onOpenPlace={fn} />` — 15 lugares de ejemplo (5 categorías × 3) con `name`, `category`, `categoryLabel`, `price` (0 = Gratis), `rating`, `reviews`, `distanceMin`, `open`, `image`. Búsqueda + filtro + orden + paginación se derivan de ese array con `useMemo`; cambiar de fecha, precio, etc. no requiere tocar el markup.

`<PlaceDetailPage place={basicPlace} onNavigateHome={fn} onNavigateToPlaces={fn} />` — `place` es el objeto "básico" de la tarjeta en la que se hizo clic (o `undefined`, para probar la página sola). `buildGenericDetail()` en `src/data/placeDetail.js` lo expande a un objeto completo: si es la Catedral de Ayacucho (`id: "catedral"`) devuelve `CATEDRAL_DETAIL`, el contenido rico exacto de la referencia (galería real de Wikimedia Commons, historia, horarios, reseñas); para cualquier otro lugar genera contenido de plantilla reutilizable (galería picsum, descripción genérica con el nombre del lugar, mismas reseñas/horarios de ejemplo) conservando nombre/categoría/precio/rating reales de la tarjeta.

`<AgendaPage onOpenEvent={fn} />` — todo deriva de `src/data/events.js`: `EVENTS` (fecha ISO `yyyy-MM-dd`, título, categoría, hora, lugar, imagen) y `SPECIAL_RANGES` (el rango de Semana Santa con una etiqueta por día). Por defecto muestra abril de 2025 (el mes donde vive el ejemplo de la referencia) con el día 13 resaltado; `‹ ›` navega meses reales con `date-fns` (`addMonths`/`subMonths`), y los puntos de color de cada celda y la lista de "Eventos de [mes]" se recalculan con `useMemo` a partir del mismo array — nunca hardcodeados por celda. Hay eventos de ejemplo en marzo y mayo de 2025 además de abril, para que la navegación de meses muestre contenido distinto.

`<EventDetailPage event={basicEvent} onNavigateHome={fn} onNavigateToAgenda={fn} onOpenPlace={fn} />` — mismo patrón que `PlaceDetailPage`: `buildGenericEventDetail()` en `src/data/eventDetail.js` devuelve `SEMANA_SANTA_DETAIL` (contenido exacto de la referencia, con un video real de YouTube verificado) para `id: "semana-santa"`, o una plantilla genérica para cualquier otro evento del array, conservando su título/categoría/fecha/lugar reales.

## Notas de implementación

- **Paleta y tipografía** centralizadas en `tailwind.config.js` (`cream`, `crimson`, `crimsondark`, `navy`, `navydark`, `graytext`, `gold`, `star`, `andeangreen`, `andeanpurple`, `coral`, `footerbg`, `footertext`, `footermuted`) y fuentes (`Playfair Display` / `Inter`) desde Google Fonts en `index.html`.
- **Carrusel del hero**: precarga todas las imágenes antes de iniciar la rotación para evitar parpadeos; `AnimatePresence` para el crossfade (~1.3s).
- **Splash de entrada**: navbar con fade + slide desde arriba; contenido con `staggerChildren` revelando elementos en secuencia, una sola vez al montar.
- **Entradas por scroll**: `StatsBar`, `EventBanner`, `QuickAccess`, `FeaturedPlaces`, `MapPreview`, `ThematicRoutes` y `Footer` animan con `whileInView`/`viewport={{ once: true }}`, así el stagger ocurre naturalmente al hacer scroll.
- **Count-up**: `useCountUp` anima cada estadística con `requestAnimationFrame` y easing ease-out, una sola vez al entrar en viewport.
- **Countdown**: recalcula cada segundo con `setInterval` (limpiado en el cleanup del `useEffect`); si la fecha ya pasó, muestra "¡Ya comenzó!".
- **Corte curvo del banner de evento**: `clip-path: url(#id)` sobre un `<clipPath>` SVG en `objectBoundingBox` (escala con el contenedor sin JS); variante vertical en escritorio y horizontal en móvil vía `lg:`.
- **Catálogo de lugares**: `PlacesPage` deriva la lista mostrada con un único `useMemo` (búsqueda + categoría + orden) y pagina el resultado client-side; cualquier cambio de filtro resetea a la página 1. `PlaceCard` usa `forwardRef` porque `AnimatePresence mode="popLayout"` necesita adjuntar un ref a sus hijos directos para medir la salida — sin eso, React tira un warning y las animaciones de salida no miden bien.
- **Favoritos**: estado por tarjeta (`useState` con un mapa `id → boolean`) en `FeaturedPlaces`, `PlacesPage` y `Gallery` (página de detalle); el corazón tiene una micro-animación de "pop" al alternar.
- **Lightbox de la galería vía portal**: `Gallery.jsx` renderiza el modal ampliado con `createPortal(..., document.body)` en vez de dejarlo anidado en el árbol normal. Sin esto, cualquier ancestro animado por Framer Motion con un `transform` inline (aunque sea `translateY(0px)`) se convierte en *containing block* de los descendientes `position: fixed`, rompiendo su posicionamiento/stacking respecto al viewport real — el botón de cerrar terminaba "debajo" del navbar aunque su `z-index` fuera mayor. Es un problema clásico de Framer Motion + modales `fixed`; el portal lo evita de raíz.
- **Comparador antes/ahora**: un `<input type="range">` transparente cubre todo el recuadro y controla un `clip-path: inset()` sobre la imagen "antes" — da arrastre por mouse, touch y teclado gratis (accesibilidad nativa del range), mientras un manejador decorativo separado sigue el mismo valor visualmente.
- **Distribución de estrellas consistente**: `scaleRatingDistribution()` en `placeDetail.js` escala las proporciones de la Catedral (80% / 14.7% / 3.7% / 1.2% / 0.4%) al número real de reseñas de cada lugar genérico, para que "Basado en N opiniones" siempre sume exactamente con las barras de 5→1 estrellas debajo (antes usaba una distribución fija de 245, que no cuadraba con lugares con otro conteo de reseñas).
- **Video "lite" de YouTube**: `EventVideo.jsx` solo muestra la miniatura (`i.ytimg.com`) y un botón de play; el `<iframe>` real (pesado) se monta recién al hacer clic. El video de ejemplo (`S34qn2cLlec`) se verificó por `oEmbed` antes de usarlo.
- **"Cómo llegar" reutilizable**: `HowToGetThere.jsx` es genérico (`mapImage`, `locationLabel`, `coords`, `shareUrl?`) y arma enlaces reales de Google Maps y Waze a partir de coordenadas; lo usan tanto el detalle de lugar (con QR, pasando `shareUrl`) como el de evento (sin QR, omitiendo esa prop).
- **Responsive**: menú hamburguesa con drawer animado por debajo de `lg` (1024px), tipografías con `clamp()`, `100dvh` con fallback `min-h-screen` en el hero, `overflow-x: hidden` global, chips de categoría con scroll-snap horizontal en móvil, y variantes personalizadas `hoverable:` / `group-hoverable:` que solo activan hover en `(hover: hover) and (pointer: fine)`.
- **Accesibilidad**: `<header>`/`<nav>`/`<main>`/`<footer>` semánticos, `aria-label`/`aria-expanded`/`aria-pressed`/`aria-current` donde corresponde, `alt` en imágenes, buscador con `role="search"`, countdown con `role="timer"` + `aria-live="polite"`, switch de tema con `role="switch"` + `aria-checked`.

## Verificación responsive sugerida

Prueba 320px, 768px, 1024px y 1440px (DevTools → responsive mode), en modo claro y oscuro, en Home y en "Lugares patrimoniales".
