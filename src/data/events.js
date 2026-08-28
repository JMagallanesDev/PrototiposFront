// Event category metadata: colors as literal Tailwind class strings (kept
// static, never string-built) so the JIT scanner always finds them.
export const EVENT_CATEGORIES = {
  religioso: {
    key: "religioso",
    label: "Religioso",
    dot: "bg-andeanpurple",
    text: "text-andeanpurple",
    bg: "bg-andeanpurple/10",
    border: "border-andeanpurple",
    ring: "bg-andeanpurple/5",
  },
  civico: {
    key: "civico",
    label: "Cívico",
    dot: "bg-eventblue",
    text: "text-eventblue",
    bg: "bg-eventblue/10",
    border: "border-eventblue",
    ring: "bg-eventblue/5",
  },
  artistico: {
    key: "artistico",
    label: "Artístico",
    dot: "bg-eventorange",
    text: "text-eventorange",
    bg: "bg-eventorange/10",
    border: "border-eventorange",
    ring: "bg-eventorange/5",
  },
  gastronomico: {
    key: "gastronomico",
    label: "Gastronómico",
    dot: "bg-andeangreen",
    text: "text-andeangreen",
    bg: "bg-andeangreen/10",
    border: "border-andeangreen",
    ring: "bg-andeangreen/5",
  },
  feria: {
    key: "feria",
    label: "Feria",
    dot: "bg-eventred",
    text: "text-eventred",
    bg: "bg-eventred/10",
    border: "border-eventred",
    ring: "bg-eventred/5",
  },
};

// ISO dates (yyyy-MM-dd). Spans March–May 2025 so the ‹ › month navigation
// always has something to show. Calendar dots and the event list are both
// derived from this single array — no per-cell hardcoding.
export const EVENTS = [
  { id: "vendimia", date: "2025-03-08", title: "Festival de la Mujer Ayacuchana", category: "civico", time: "10:00 a.m.", location: "Plaza de Armas", image: "https://picsum.photos/seed/mujer-agenda/300/300" },
  { id: "feria-libro", date: "2025-03-19", title: "Feria del Libro Regional", category: "feria", time: "09:00 a.m. - 07:00 p.m.", location: "Casa de la Cultura", image: "https://picsum.photos/seed/feriaLibro-agenda/300/300" },

  { id: "semana-santa", date: "2025-04-13", title: "Semana Santa Ayacucho", category: "religioso", time: "Todo el día", location: "Centro Histórico de Ayacucho", image: "https://picsum.photos/seed/semanasanta-agenda/300/300" },
  { id: "feria-artesania", date: "2025-04-19", title: "Feria de Artesanía", category: "feria", time: "09:00 a.m. - 08:00 p.m.", location: "Plaza de Armas", image: "https://picsum.photos/seed/feriaartesania-agenda/300/300" },
  { id: "festival-quinua", date: "2025-04-22", title: "Festival Gastronómico de la Quinua", category: "gastronomico", time: "11:00 a.m. - 06:00 p.m.", location: "Alameda Valdelirios", image: "https://picsum.photos/seed/quinua-agenda/300/300" },
  { id: "concierto-tradicional", date: "2025-04-25", title: "Concierto de Música Tradicional", category: "artistico", time: "07:00 p.m.", location: "Teatro Municipal", image: "https://picsum.photos/seed/concierto-agenda/300/300" },
  { id: "desfile-civico", date: "2025-04-28", title: "Desfile Cívico Escolar", category: "civico", time: "08:00 a.m.", location: "Av. Independencia", image: "https://picsum.photos/seed/desfile-agenda/300/300" },
  { id: "feria-dominical", date: "2025-04-30", title: "Feria Dominical de Productores", category: "feria", time: "08:00 a.m. - 02:00 p.m.", location: "Alameda Valdelirios", image: "https://picsum.photos/seed/feriadominical-agenda/300/300" },

  { id: "festival-cruces", date: "2025-05-03", title: "Festival de Cruces", category: "religioso", time: "Todo el día", location: "Barrio de Santa Ana", image: "https://picsum.photos/seed/cruces-agenda/300/300" },
  { id: "danzas-folkloricas", date: "2025-05-24", title: "Festival de Danzas Folklóricas", category: "artistico", time: "04:00 p.m.", location: "Plaza de Armas", image: "https://picsum.photos/seed/danzas-agenda/300/300" },
];

// Semana Santa 2025: a multi-day range highlight with a per-day sub-label,
// layered on top of (not instead of) the regular "semana-santa" event dot.
export const SPECIAL_RANGES = [
  {
    id: "semana-santa-range",
    category: "religioso",
    days: {
      "2025-04-14": "Lunes Santo",
      "2025-04-15": "Martes Santo",
      "2025-04-16": "Miércoles Santo",
      "2025-04-17": "Jueves Santo",
      "2025-04-18": "Viernes Santo",
      "2025-04-19": "Sábado Santo",
      "2025-04-20": "Domingo de Resurrección",
    },
  },
];
