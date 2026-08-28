// Rich detail content for the event-detail page, mirroring the pattern used
// for place details: `SEMANA_SANTA_DETAIL` is the exact flagship example
// from the design reference, `buildGenericEventDetail` expands any basic
// agenda event into a full detail object with reusable template content.

const PLAZA_ARMAS = {
  id: "plazaarmas",
  name: "Plaza de Armas",
  categoryLabel: "Plaza histórica",
  image: "https://commons.wikimedia.org/wiki/Special:FilePath/Plaza_de_Armas_de_Huamanga.jpg?width=500",
  rating: 4.8,
  reviews: 312,
};

// Ayacucho's Plaza de Armas — used as the default associated coordinates.
const DEFAULT_COORDS = { lat: -13.1588, lng: -74.2239 };

const DEFAULT_WEATHER = { temp: 22, condition: "Soleado", max: 25, min: 12 };

export const SEMANA_SANTA_DETAIL = {
  id: "semana-santa",
  title: "Semana Santa Ayacucho 2025",
  category: "religioso",
  dateRangeLabel: "13 - 20 de abril, 2025",
  image: "https://commons.wikimedia.org/wiki/Special:FilePath/R%C3%A9surrection_ayacucho_(40297272375).jpg?width=1400",
  description: [
    "La Semana Santa de Ayacucho es una de las manifestaciones religiosas y culturales más importantes del Perú. Declarada Patrimonio Cultural de la Nación, esta festividad congrega a miles de fieles y visitantes en torno a las procesiones, ceremonias y tradiciones que se mantienen vivas desde la época colonial.",
    "Durante ocho días, las calles de Huamanga se llenan de fe, música, arte y devoción. Las imágenes religiosas recorren los templos y calles históricas en medio de alfombras florales, cánticos y el profundo fervor del pueblo ayacuchano.",
    "Una experiencia única que combina espiritualidad, cultura y patrimonio en un escenario incomparable.",
  ],
  videoId: "S34qn2cLlec",
  videoTitle: "Semana Santa Ayacucho - Fe y Tradición",
  weather: DEFAULT_WEATHER,
  associatedPlace: PLAZA_ARMAS,
  coords: DEFAULT_COORDS,
  locationLabel: "Plaza de Armas",
  mapImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Ciudad_de_Ayacucho.jpg?width=900",
};

/** Expands a basic agenda event into a full detail object using generic template content. */
export function buildGenericEventDetail(basicEvent) {
  if (!basicEvent) return SEMANA_SANTA_DETAIL;
  if (basicEvent.id === SEMANA_SANTA_DETAIL.id) return SEMANA_SANTA_DETAIL;

  const seed = basicEvent.id ?? "evento";

  return {
    id: basicEvent.id ?? seed,
    title: basicEvent.title ?? "Evento cultural",
    category: basicEvent.category ?? "civico",
    dateRangeLabel: basicEvent.dateLabel ?? basicEvent.time ?? "Fecha por confirmar",
    image: basicEvent.image ?? `https://picsum.photos/seed/${seed}-detalle/1400/800`,
    description: [
      `${basicEvent.title ?? "Este evento"} es parte del calendario cultural de Ayacucho, una cita que reúne a la comunidad en torno a sus tradiciones y su identidad.`,
      `El programa incluye actividades para todas las edades, pensadas para compartir en familia y conocer de cerca las costumbres locales.`,
      `Te invitamos a vivir esta experiencia y ser parte de la agenda cultural de Huamanga.`,
    ],
    videoId: "S34qn2cLlec",
    videoTitle: `${basicEvent.title ?? "Evento"} - Ayacucho`,
    weather: DEFAULT_WEATHER,
    associatedPlace: { ...PLAZA_ARMAS, name: basicEvent.location ?? PLAZA_ARMAS.name },
    coords: DEFAULT_COORDS,
    locationLabel: basicEvent.location ?? "Plaza de Armas",
    mapImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Ciudad_de_Ayacucho.jpg?width=900",
  };
}
