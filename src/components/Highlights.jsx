import StatsBar from "./StatsBar.jsx";
import EventBanner from "./EventBanner.jsx";
import QuickAccess from "./QuickAccess.jsx";

// Semana Santa 2025 in Ayacucho falls in mid-April; kept as a sensible
// default so the countdown has something real to tick toward.
const DEFAULT_TARGET_DATE = "2027-04-18T00:00:00";

/**
 * The section directly beneath the hero: live stats, the featured-event
 * countdown banner, and the quick-access grid. Composed here so the page
 * only needs to mount one component for the whole block.
 */
export default function Highlights({ targetDate = DEFAULT_TARGET_DATE }) {
  return (
    <section className="relative bg-cream py-16 sm:py-20 overflow-hidden">
      {/* Marca de agua andina en ambos bordes laterales, muy sutil */}
      <svg
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMinYMin slice"
      >
        <defs>
          <pattern id="highlights-greca-left" width="50" height="50" patternUnits="userSpaceOnUse">
            <path
              d="M0 25 L12.5 12.5 L25 25 L12.5 37.5 Z M25 25 L37.5 12.5 L50 25 L37.5 37.5 Z"
              fill="none"
              stroke="#1B2A4A"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="100" height="800" fill="url(#highlights-greca-left)" />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute right-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMaxYMin slice"
      >
        <rect width="100" height="800" fill="url(#highlights-greca-left)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-8 sm:gap-10">
        <StatsBar />
        <EventBanner targetDate={targetDate} />
        <QuickAccess />
      </div>
    </section>
  );
}
