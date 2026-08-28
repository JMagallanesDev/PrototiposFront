import { useEffect, useRef, useState } from "react";

/**
 * Animates a number from 0 to `value` once `start` becomes true.
 * Uses requestAnimationFrame with an ease-out curve so it feels alive
 * without depending on Framer Motion's numeric interpolation.
 */
export default function useCountUp(value, { start = false, duration = 1400 } = {}) {
  const [display, setDisplay] = useState(0);
  const played = useRef(false);

  useEffect(() => {
    if (!start || played.current) return;
    played.current = true;

    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    }

    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value, duration]);

  return display;
}
