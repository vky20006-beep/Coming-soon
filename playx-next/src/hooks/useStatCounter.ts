import { useEffect, useRef, useState, useCallback } from 'react';

export function useStatCounter(target: number, suffix = '', duration = 2000) {
  const [displayValue, setDisplayValue] = useState(`0${suffix}`);
  const ref = useRef<HTMLElement | null>(null);
  const animatedRef = useRef(false);

  const setRef = useCallback((node: HTMLElement | null) => {
    ref.current = node;
  }, []);

  useEffect(() => {
    if (!ref.current || animatedRef.current) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animatedRef.current = true;
      const animationFrame = window.requestAnimationFrame(() => setDisplayValue(`${target.toLocaleString()}${suffix}`));
      return () => window.cancelAnimationFrame(animationFrame);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animatedRef.current) {
        animatedRef.current = true;
        let startTime: number | null = null;

        const step = (now: number) => {
          if (!startTime) startTime = now;
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);

          setDisplayValue(`${current.toLocaleString()}${suffix}`);

          if (progress < 1) {
            requestAnimationFrame(step);
          }
        };

        requestAnimationFrame(step);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [target, suffix, duration]);

  return { ref: setRef, displayValue };
}
