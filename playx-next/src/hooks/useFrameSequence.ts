import { useState, useEffect, useRef, useCallback } from 'react';
import { SportSegment, SportId } from '@/types';

const TOTAL_FRAMES = 233;
// 18 px of scroll per frame → total scroll distance = 233 * 18 + 1 viewport
const SCROLL_MULTIPLIER = 18;
const FRAME_PATH = (i: number) =>
  `/zip_club/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;

export const SPORT_SEGMENTS: SportSegment[] = [
  { id: 'cricket',     start: 0,   end: 40,  captionId: 'caption-cricket'     },
  { id: 'football',   start: 41,  end: 85,  captionId: 'caption-football'    },
  { id: 'pickleball', start: 86,  end: 130, captionId: 'caption-pickleball'  },
  { id: 'tabletennis',start: 131, end: 190, captionId: 'caption-tabletennis' },
  { id: 'badminton',  start: 191, end: 232, captionId: 'caption-badminton'   },
];

function getSportForFrame(frame: number): SportId | null {
  const seg = SPORT_SEGMENTS.find(s => frame >= s.start && frame <= s.end);
  return seg ? seg.id : null;
}

export function useFrameSequence() {
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSport, setActiveSport] = useState<SportId | null>(null);

  // Refs — never cause re-renders on their own
  const introRef        = useRef<HTMLElement>(null);
  const canvasRef       = useRef<HTMLCanvasElement>(null);
  const framesRef       = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const loadedRef       = useRef<boolean[]>(new Array(TOTAL_FRAMES).fill(false));
  const currentFrameRef = useRef(0);
  const activeSportRef  = useRef<SportId | null>(null);
  const rafRef          = useRef<number | null>(null);
  const canvasSizedRef  = useRef(false);

  // ─── Canvas sizing ────────────────────────────────────────────────────────
  // Resize the canvas to fill the viewport at the correct DPR.
  // Returns the logical dimensions {vw, vh} for use in draw calls.
  const sizeCanvas = useCallback((): { vw: number; vh: number } | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const dpr = window.devicePixelRatio || 1;
    const vw  = window.innerWidth;
    const vh  = window.innerHeight;

    canvas.width        = Math.floor(vw * dpr);
    canvas.height       = Math.floor(vh * dpr);
    canvas.style.width  = `${vw}px`;
    canvas.style.height = `${vh}px`;
    canvasSizedRef.current = true;
    return { vw, vh };
  }, []);

  // ─── Draw a single frame ──────────────────────────────────────────────────
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Ensure canvas is sized before first draw
    if (!canvasSizedRef.current) {
      sizeCanvas();
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Find the best available frame (nearest loaded one)
    let actualIndex = index;
    if (!loadedRef.current[index]) {
      // Search backwards first (already played frames are likely loaded)
      let found = false;
      for (let i = index - 1; i >= 0; i--) {
        if (loadedRef.current[i]) { actualIndex = i; found = true; break; }
      }
      if (!found) {
        for (let i = index + 1; i < TOTAL_FRAMES; i++) {
          if (loadedRef.current[i]) { actualIndex = i; break; }
        }
      }
    }

    const img = framesRef.current[actualIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const vw  = canvas.width  / dpr;  // logical width
    const vh  = canvas.height / dpr;  // logical height

    const fw    = img.naturalWidth;
    const fh    = img.naturalHeight;
    const scale = Math.max(vw / fw, vh / fh);
    const dw    = fw * scale;
    const dh    = fh * scale;
    const dx    = (vw - dw) / 2;
    const dy    = (vh - dh) / 2;

    // Reset transform to identity, then apply DPR scale once
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);
    ctx.drawImage(img, dx, dy, dw, dh);
  }, [sizeCanvas]);

  // ─── Preload all frames ───────────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const CONCURRENCY = 12;
    const INITIAL_THRESHOLD = 20; // show site after 20 frames loaded

    const loadFrame = (index: number): Promise<void> => {
      return new Promise<void>((resolve) => {
        if (loadedRef.current[index]) { resolve(); return; }

        const img = new Image();
        img.decoding = 'async';

        const done = (ok: boolean) => {
          if (cancelled) { resolve(); return; }
          if (ok) loadedRef.current[index] = true;
          framesRef.current[index] = img;

          loadedCount++;
          setLoadingPercent(Math.min(100, Math.round((loadedCount / TOTAL_FRAMES) * 100)));

          // Immediately redraw if the user is currently on this frame
          if (currentFrameRef.current === index) drawFrame(index);

          if (loadedCount >= INITIAL_THRESHOLD) setIsLoaded(true);
          resolve();
        };

        img.onload  = () => done(true);
        img.onerror = () => done(false);
        img.src     = FRAME_PATH(index + 1); // files are 1-indexed
      });
    };

    const run = async () => {
      // Load frame 0 (first visible frame) first, then draw it immediately
      await loadFrame(0);
      if (cancelled) return;
      sizeCanvas();
      drawFrame(0);

      // Kick off remaining frames with controlled concurrency
      const queue = Array.from({ length: TOTAL_FRAMES - 1 }, (_, i) => i + 1);
      let ptr = 0;

      const worker = async () => {
        while (ptr < queue.length && !cancelled) {
          await loadFrame(queue[ptr++]);
        }
      };

      await Promise.all(Array.from({ length: CONCURRENCY }, worker));
      if (!cancelled) setIsLoaded(true);
    };

    run();

    // Safety: reveal after 5 s even if network is slow
    const safetyTimer = setTimeout(() => {
      if (!cancelled) setIsLoaded(true);
    }, 5000);

    return () => {
      cancelled = true;
      clearTimeout(safetyTimer);
    };
  }, [drawFrame, sizeCanvas]);

  // ─── Resize handler ───────────────────────────────────────────────────────
  useEffect(() => {
    const handleResize = () => {
      sizeCanvas();
      drawFrame(currentFrameRef.current);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame, sizeCanvas]);

  // ─── Scroll-driven frame scrubbing ────────────────────────────────────────
  useEffect(() => {
    if (!isLoaded) return;

    // Handle reduced-motion preference
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      drawFrame(0);
      const sport = getSportForFrame(0);
      activeSportRef.current = sport;
      setActiveSport(sport);
      return;
    }

    // Set intro height so the page is scrollable for the animation
    if (introRef.current) {
      introRef.current.style.height = `${TOTAL_FRAMES * SCROLL_MULTIPLIER + window.innerHeight}px`;
    }

    // Set initial active sport
    const initSport = getSportForFrame(0);
    if (initSport !== activeSportRef.current) {
      activeSportRef.current = initSport;
      setActiveSport(initSport);
    }

    const onScroll = () => {
      if (rafRef.current !== null) return; // already scheduled

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;

        const intro = introRef.current;
        if (!intro) return;

        // Read fresh scroll position inside rAF — avoids stale closures
        const scrollTop    = window.scrollY;
        const introTop     = intro.offsetTop;
        const maxScroll    = intro.offsetHeight - window.innerHeight;

        if (maxScroll <= 0) return;

        const rawProgress  = (scrollTop - introTop) / maxScroll;
        const progress     = Math.max(0, Math.min(1, rawProgress));
        const targetFrame  = Math.min(
          TOTAL_FRAMES - 1,
          Math.floor(progress * (TOTAL_FRAMES - 1))
        );

        if (targetFrame !== currentFrameRef.current) {
          currentFrameRef.current = targetFrame;
          drawFrame(targetFrame);

          const next = getSportForFrame(targetFrame);
          if (next !== activeSportRef.current) {
            activeSportRef.current = next;
            setActiveSport(next);
          }
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Run once immediately to set the right frame for current scroll position
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isLoaded, drawFrame]);

  // ─── Set section height on mount (before isLoaded for layout) ────────────
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    if (introRef.current) {
      introRef.current.style.height = `${TOTAL_FRAMES * SCROLL_MULTIPLIER + window.innerHeight}px`;
    }
  }, []);

  return {
    loadingPercent,
    isLoaded,
    activeSport,
    introRef,
    canvasRef,
  };
}
