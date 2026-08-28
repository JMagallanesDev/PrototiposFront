import FeaturedPlaces from "./FeaturedPlaces.jsx";
import MapPreview from "./MapPreview.jsx";
import ThematicRoutes from "./ThematicRoutes.jsx";

/**
 * Section beneath the Highlights block: featured place cards, the
 * non-interactive heritage map preview, and thematic route cards.
 */
export default function PlacesSection({ onViewAllPlaces, onOpenPlace }) {
  return (
    <section id="lugares" className="relative bg-cream py-16 sm:py-20 overflow-hidden">
      {/* Marca de agua andina en ambos bordes laterales, muy sutil */}
      <svg
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMinYMin slice"
      >
        <defs>
          <pattern id="places-greca" width="50" height="50" patternUnits="userSpaceOnUse">
            <path
              d="M0 25 L12.5 12.5 L25 25 L12.5 37.5 Z M25 25 L37.5 12.5 L50 25 L37.5 37.5 Z"
              fill="none"
              stroke="#1B2A4A"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="100" height="800" fill="url(#places-greca)" />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute right-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMaxYMin slice"
      >
        <rect width="100" height="800" fill="url(#places-greca)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-16 sm:gap-20">
        <FeaturedPlaces onViewAll={onViewAllPlaces} onOpenPlace={onOpenPlace} />
        <MapPreview />
        <ThematicRoutes />
      </div>
    </section>
  );
}
