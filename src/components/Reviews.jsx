import { Star, ChevronRight } from "lucide-react";
import RatingSummary from "./RatingSummary.jsx";
import ReviewCard from "./ReviewCard.jsx";

export default function Reviews({ rating, reviewsCount, distribution, reviews }) {
  return (
    <section aria-labelledby="resenas-heading">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h2
          id="resenas-heading"
          className="flex items-center gap-2.5 font-serif font-semibold text-navy dark:text-cream text-xl sm:text-2xl"
        >
          <Star size={20} className="fill-star text-star" aria-hidden="true" />
          Reseñas
        </h2>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 border border-crimson text-crimson font-semibold text-sm px-4 py-2 rounded-xl hoverable:bg-crimson hoverable:text-white transition-colors"
        >
          Escribir reseña
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <RatingSummary rating={rating} reviewsCount={reviewsCount} distribution={distribution} />
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-6">
        <button
          type="button"
          className="inline-flex items-center gap-1 text-sm font-semibold text-navy dark:text-cream hoverable:text-crimson transition-colors"
        >
          Ver todas las reseñas ({reviewsCount})
          <ChevronRight size={15} />
        </button>
      </div>
    </section>
  );
}
