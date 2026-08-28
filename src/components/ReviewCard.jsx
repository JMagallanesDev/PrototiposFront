import { useState } from "react";
import { ThumbsUp } from "lucide-react";
import StarRating from "./StarRating.jsx";

export default function ReviewCard({ review }) {
  const [helpful, setHelpful] = useState(review.helpful);
  const [marked, setMarked] = useState(false);

  function markHelpful() {
    if (marked) return;
    setHelpful((n) => n + 1);
    setMarked(true);
  }

  return (
    <div className="bg-white dark:bg-navydark/50 rounded-2xl shadow-soft p-4 sm:p-5 flex flex-col gap-3 flex-1 min-w-0">
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="w-10 h-10 rounded-full bg-crimson/10 text-crimson flex items-center justify-center font-serif font-semibold shrink-0"
        >
          {review.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-navy dark:text-cream truncate">{review.name}</div>
          <div className="text-xs text-graytext dark:text-cream/50">{review.when}</div>
        </div>
      </div>

      <StarRating value={review.rating} size={13} />

      <p className="text-sm text-graytext dark:text-cream/70 leading-relaxed">{review.text}</p>

      <button
        type="button"
        onClick={markHelpful}
        aria-pressed={marked}
        className={`inline-flex items-center gap-1.5 text-xs font-medium w-fit transition-colors ${
          marked ? "text-crimson" : "text-graytext dark:text-cream/50 hoverable:text-crimson"
        }`}
      >
        <ThumbsUp size={13} className={marked ? "fill-crimson/20" : ""} />
        Útil {helpful}
      </button>
    </div>
  );
}
