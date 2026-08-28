import { Star, StarHalf } from "lucide-react";

/** Renders 5 stars (full/half/empty) for a 0-5 rating value. */
export default function StarRating({ value, size = 14 }) {
  const full = Math.floor(value);
  const hasHalf = value - full >= 0.5;
  const empty = Math.max(0, 5 - full - (hasHalf ? 1 : 0));

  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${value} de 5 estrellas`}>
      {Array.from({ length: full }).map((_, i) => (
        <Star key={`full-${i}`} size={size} className="fill-star text-star" />
      ))}
      {hasHalf && <StarHalf size={size} className="fill-star text-star" />}
      {Array.from({ length: empty }).map((_, i) => (
        <Star key={`empty-${i}`} size={size} className="text-star/30" />
      ))}
    </div>
  );
}
