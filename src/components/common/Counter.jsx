import { useEffect, useRef, useState } from 'react';

/**
 * Counts a number up from zero once it scrolls into view.
 * Prints the final figure in the HTML (no script -> final value),
 * and rests immediately under reduced motion.
 */
export function Counter({ value, duration = 1400, format = (n) => String(n) }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(null); // null = not started, show final

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplay(Number(value) || 0);
      return;
    }

    let raf;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();

        const target = Number(value) || 0;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(target * eased));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return <span ref={ref}>{format(display === null ? Number(value) || 0 : display)}</span>;
}
