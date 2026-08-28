import { useState } from "react";
import { Play } from "lucide-react";

/**
 * "Lite" YouTube embed: shows the thumbnail with a play button and only
 * mounts the real (heavier) iframe once the visitor actually clicks it.
 */
export default function EventVideo({ videoId, title }) {
  const [loaded, setLoaded] = useState(false);
  const thumbnail = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-soft bg-black">
      {loaded ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          aria-label={`Reproducir video: ${title}`}
          className="group absolute inset-0 w-full h-full"
        >
          <img src={thumbnail} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/25 group-hoverable:bg-black/35 transition-colors" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-crimson/90 flex items-center justify-center shadow-soft group-hoverable:scale-105 transition-transform">
              <Play size={28} className="text-white ml-1" fill="currentColor" />
            </span>
          </span>
          <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3 text-left">
            <span className="text-white text-sm sm:text-base font-medium">{title}</span>
          </span>
        </button>
      )}
    </div>
  );
}
