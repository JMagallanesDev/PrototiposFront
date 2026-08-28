import { Star } from "lucide-react";
import StarRating from "./StarRating.jsx";

export default function RatingSummary({ rating, reviewsCount, distribution }) {
  const max = Math.max(...Object.values(distribution), 1);

  return (
    <div className="flex flex-col items-center sm:items-start gap-3 sm:w-56 shrink-0">
      <span className="font-serif font-bold text-navy dark:text-cream text-5xl leading-none">{rating}</span>
      <StarRating value={rating} size={18} />
      <span className="text-sm text-graytext dark:text-cream/50">Basado en {reviewsCount} opiniones</span>

      <div className="w-full flex flex-col gap-1.5 mt-2">
        {[5, 4, 3, 2, 1].map((stars) => {
          const count = distribution[stars] ?? 0;
          const width = Math.round((count / max) * 100);
          return (
            <div key={stars} className="flex items-center gap-2 text-xs text-graytext dark:text-cream/50">
              <span className="w-3 text-right font-medium text-navy dark:text-cream">{stars}</span>
              <Star size={11} className="fill-star text-star shrink-0" aria-hidden="true" />
              <div className="flex-1 h-1.5 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
                <div className="h-full bg-star rounded-full" style={{ width: `${width}%` }} />
              </div>
              <span className="w-6 text-right">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
