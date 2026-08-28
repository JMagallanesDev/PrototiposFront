import { QRCodeSVG } from "qrcode.react";
import { MapPin, Map, Navigation, Share2 } from "lucide-react";

/**
 * "Cómo llegar" panel: a non-interactive mini-map, a location pin, and
 * functional Google Maps / Waze deep links built from real coordinates.
 * `shareUrl` is optional — when provided, an extra "Compartir" + QR block
 * is shown (used by the place-detail page; the event-detail page omits it).
 */
export default function HowToGetThere({ mapImage, locationLabel, coords, shareUrl }) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lng}`;
  const wazeUrl = `https://waze.com/ul?ll=${coords.lat},${coords.lng}&navigate=yes`;

  return (
    <div className="bg-white dark:bg-navydark/50 rounded-2xl shadow-soft p-5">
      <h3 className="font-serif font-semibold text-navy dark:text-cream text-lg mb-4">Cómo llegar</h3>

      <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
        <img
          src={mapImage}
          alt={`Mapa aproximado de ubicación de ${locationLabel}`}
          className="absolute inset-0 w-full h-full object-cover grayscale-[30%] sepia-[.2] saturate-[.75] contrast-[.92] brightness-105"
        />
        <div className="absolute inset-0 bg-cream/35" aria-hidden="true" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full flex flex-col items-center">
          <div
            className="w-8 h-8 bg-crimson shadow-md"
            style={{ borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)" }}
          >
            <MapPin
              size={14}
              className="text-white absolute top-1/2 left-1/2"
              style={{ transform: "translate(-50%, -50%) rotate(45deg)" }}
            />
          </div>
          <span className="mt-1 bg-white rounded-full px-2.5 py-1 text-xs font-medium text-navy shadow-soft whitespace-nowrap">
            {locationLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-black/10 dark:border-white/15 text-navy dark:text-cream text-xs font-semibold px-3.5 py-2 rounded-full hoverable:border-crimson hoverable:text-crimson transition-colors"
        >
          <Map size={14} />
          Google Maps
        </a>
        <a
          href={wazeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-black/10 dark:border-white/15 text-navy dark:text-cream text-xs font-semibold px-3.5 py-2 rounded-full hoverable:border-crimson hoverable:text-crimson transition-colors"
        >
          <Navigation size={14} />
          Waze
        </a>
        {shareUrl && (
          <button
            type="button"
            className="inline-flex items-center gap-1.5 border border-black/10 dark:border-white/15 text-navy dark:text-cream text-xs font-semibold px-3.5 py-2 rounded-full hoverable:border-crimson hoverable:text-crimson transition-colors"
          >
            <Share2 size={14} />
            Compartir
          </button>
        )}
      </div>

      {shareUrl && (
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-lg border border-black/10 shrink-0">
            <QRCodeSVG value={shareUrl} size={64} bgColor="#ffffff" fgColor="#1B2A4A" />
          </div>
          <span className="text-xs text-graytext dark:text-cream/50">Escanea para llegar</span>
        </div>
      )}
    </div>
  );
}
