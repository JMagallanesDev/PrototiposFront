import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Full-bleed background image carousel with automatic crossfade.
 * Preloads every image up front so cycling never flashes, and gives the
 * very first frame a slow fade + zoom-out for the splash entrance.
 */
export default function BackgroundCarousel({ images, interval = 5500, alt = "" }) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const timerRef = useRef(null);

  // Preload all slides before starting the auto-rotation.
  useEffect(() => {
    let cancelled = false;
    let remaining = images.length;

    if (remaining === 0) return;

    images.forEach((src) => {
      const img = new Image();
      img.src = src;
      const done = () => {
        remaining -= 1;
        if (!cancelled && remaining <= 0) setLoaded(true);
      };
      img.onload = done;
      img.onerror = done;
    });

    return () => {
      cancelled = true;
    };
  }, [images]);

  // Auto-advance the carousel once images are ready.
  useEffect(() => {
    if (!loaded || images.length <= 1) return;

    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timerRef.current);
  }, [loaded, images.length, interval]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-navy">
      <AnimatePresence mode="sync">
        <motion.img
          key={index}
          src={images[index]}
          alt={alt}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.3, ease: "easeInOut" },
            scale: { duration: 6, ease: "easeOut" },
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
    </div>
  );
}
