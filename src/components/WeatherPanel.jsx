import { Sun, Info } from "lucide-react";

export default function WeatherPanel({ weather }) {
  return (
    <div className="bg-white dark:bg-navydark/50 rounded-2xl shadow-soft p-5">
      <h3 className="font-serif font-semibold text-navy dark:text-cream text-lg mb-4">Clima pronosticado</h3>

      <div className="flex flex-col items-center text-center gap-1.5 py-2">
        <Sun size={40} className="text-star" aria-hidden="true" />
        <span className="font-serif font-bold text-navy dark:text-cream text-4xl leading-none mt-1">
          {weather.temp}°C
        </span>
        <span className="text-sm text-graytext dark:text-cream/60">{weather.condition}</span>
      </div>

      <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-black/5 dark:border-white/10 text-sm">
        <span className="font-semibold text-eventred">Máx. {weather.max}°C</span>
        <span className="w-px h-4 bg-black/10 dark:bg-white/15" aria-hidden="true" />
        <span className="font-semibold text-eventblue">Mín. {weather.min}°C</span>
      </div>

      <p className="flex items-center gap-1.5 justify-center text-xs text-graytext dark:text-cream/50 mt-4">
        <Info size={13} aria-hidden="true" />
        Clima típico de la temporada
      </p>
    </div>
  );
}
