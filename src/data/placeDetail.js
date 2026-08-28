// Rich detail content for the place-detail page. `CATEDRAL_DETAIL` is the
// exact flagship example from the design reference; `buildGenericDetail`
// expands any basic catalog place (name/category/price/rating/...) into a
// full detail object using sensible, reusable template content, so the
// same <PlaceDetailPage> works for every place in the catalog.

const GENERIC_REVIEWS = [
  { id: "r1", name: "María Fernanda", when: "Hace 2 días", rating: 5, text: "Impresionante arquitectura e historia. Un lugar que transmite paz y devoción.", helpful: 12 },
  { id: "r2", name: "Carlos Alberto", when: "Hace 1 semana", rating: 5, text: "Muy bien conservado. La guía fue excelente y muy amable.", helpful: 8 },
  { id: "r3", name: "Lucía Méndez", when: "Hace 2 semanas", rating: 5, text: "Hermoso lugar, ideal para conocer la historia de Ayacucho.", helpful: 6 },
];

const GENERIC_SCHEDULE = [
  { day: "Lunes", hours: "08:00 – 18:00" },
  { day: "Martes", hours: "08:00 – 18:00" },
  { day: "Miércoles", hours: "08:00 – 18:00" },
  { day: "Jueves", hours: "08:00 – 18:00" },
  { day: "Viernes", hours: "08:00 – 18:00" },
  { day: "Sábado", hours: "08:00 – 19:00" },
  { day: "Domingo", hours: "08:00 – 13:00" },
];

const GENERIC_SERVICES = {
  accessibility: true,
  restrooms: true,
  cardPayment: true,
  kidsFriendly: true,
  taxi: true,
  guide: true,
};

const GENERIC_RATING_DISTRIBUTION = { 5: 196, 4: 36, 3: 9, 2: 3, 1: 1 };

// Same star-distribution shape as the Catedral example (80% / 14.7% / 3.7%
// / 1.2% / 0.4%), scaled to any other place's real review count so the
// summary total always matches the bars beneath it.
function scaleRatingDistribution(reviewsCount) {
  if (!reviewsCount) return { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  const shares = { 5: 0.8, 4: 0.147, 3: 0.037, 2: 0.012, 1: 0.004 };
  const scaled = Object.fromEntries(
    Object.entries(shares).map(([stars, share]) => [stars, Math.round(reviewsCount * share)])
  );
  const roundedTotal = Object.values(scaled).reduce((sum, n) => sum + n, 0);
  scaled[5] += reviewsCount - roundedTotal; // absorb rounding drift in the largest bucket
  return scaled;
}

// Ayacucho's Plaza de Armas — used as the default coordinates for places
// that don't carry their own (this demo catalog doesn't store real geo data).
const DEFAULT_COORDS = { lat: -13.1588, lng: -74.2239 };

export const CATEDRAL_DETAIL = {
  id: "catedral",
  name: "Catedral de Ayacucho",
  category: "Iglesia",
  categoryLabel: "Iglesia",
  price: 10,
  durationLabel: "1h aprox.",
  rating: 4.8,
  reviewsCount: 245,
  open: true,
  locationLabel: "Plaza de Armas",
  mapImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Ciudad_de_Ayacucho.jpg?width=900",
  coords: DEFAULT_COORDS,
  images: [
    "https://commons.wikimedia.org/wiki/Special:FilePath/Catedral_de_Huamanga_-_Ayacucho.jpg?width=1400",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Catedral_de_Ayacucho_(25646655978).jpg?width=1400",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Catedral_de_Ayacucho_(39487289112).jpg?width=1400",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Catedral_de_Ayacucho_(39517424791).jpg?width=1400",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Campanario_de_la_Catedral_de_Ayacucho.jpg?width=1400",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Catedral_Basílica_de_Santa_María_en_Ayacucho.jpg?width=1400",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Ayacucho_church_by_night.jpg?width=1400",
  ],
  beforeImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Ayacucho_1847.jpg?width=1200",
  afterImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Catedral_de_Huamanga_-_Ayacucho.jpg?width=1200",
  description: [
    "La Catedral de Ayacucho, también conocida como Basílica Catedral de Santa María, es el principal templo católico de la ciudad de Ayacucho y uno de los más importantes del Perú. Su construcción se inició en 1540 y se culminó en 1664, sobre antiguos cimientos de templos coloniales.",
    "Su arquitectura combina estilos renacentista, barroco y neoclásico. En su interior alberga valiosas obras de arte religioso, retablos tallados en madera y pinturas de la Escuela Cusqueña.",
    "Declarada Patrimonio Cultural de la Nación, la catedral es símbolo de la fe y la historia viva de Huamanga.",
  ],
  services: GENERIC_SERVICES,
  schedule: GENERIC_SCHEDULE,
  reviews: GENERIC_REVIEWS,
  ratingDistribution: GENERIC_RATING_DISTRIBUTION,
};

// Different listing components format price differently (a plain number,
// or strings like "Gratis" / "S/ 10.00") — normalize to a number here so
// every consumer of the detail object can rely on 0 meaning free.
function normalizePrice(price) {
  if (typeof price === "number") return price;
  if (typeof price === "string") {
    const match = price.match(/[\d.]+/);
    return match ? Number(match[0]) : 0;
  }
  return 0;
}

/** Expands a basic catalog place into a full detail object using generic template content. */
export function buildGenericDetail(basicPlace) {
  if (!basicPlace) return CATEDRAL_DETAIL;
  if (basicPlace.id === CATEDRAL_DETAIL.id) return CATEDRAL_DETAIL;

  const seed = basicPlace.id ?? "lugar";
  const images = Array.from({ length: 7 }, (_, i) => `https://picsum.photos/seed/${seed}-detalle-${i}/1400/1000`);
  const reviewsCount = basicPlace.reviews ?? basicPlace.reviewsCount ?? 0;

  return {
    id: basicPlace.id ?? seed,
    name: basicPlace.name ?? "Lugar patrimonial",
    category: basicPlace.category ?? basicPlace.categoryLabel ?? "Lugar",
    categoryLabel: basicPlace.categoryLabel ?? basicPlace.category ?? "Lugar",
    price: normalizePrice(basicPlace.price),
    durationLabel: "1h aprox.",
    rating: basicPlace.rating ?? 4.5,
    reviewsCount,
    open: basicPlace.open ?? true,
    locationLabel: "Plaza de Armas",
    mapImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Ciudad_de_Ayacucho.jpg?width=900",
    coords: DEFAULT_COORDS,
    images: basicPlace.image ? [basicPlace.image, ...images.slice(1)] : images,
    beforeImage: `https://picsum.photos/seed/${seed}-antes/1200/800`,
    afterImage: basicPlace.image ?? `https://picsum.photos/seed/${seed}-ahora/1200/800`,
    description: [
      `${basicPlace.name} es uno de los lugares más representativos de Huamanga, parte del recorrido patrimonial que da vida a la identidad cultural de Ayacucho.`,
      `A lo largo de los años se ha mantenido como un punto de encuentro entre tradición y comunidad, reflejando la riqueza histórica y arquitectónica de la región.`,
      `Hoy en día recibe visitantes que buscan conocer de cerca la historia viva de Ayacucho y su legado cultural.`,
    ],
    services: GENERIC_SERVICES,
    schedule: GENERIC_SCHEDULE,
    reviews: GENERIC_REVIEWS,
    ratingDistribution: scaleRatingDistribution(reviewsCount),
  };
}
