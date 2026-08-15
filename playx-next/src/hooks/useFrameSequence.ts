import { useState, useEffect, useRef, useCallback } from 'react';
import { SportSegment, SportId } from '@/types';

const TOTAL_FRAMES = 233;
const SCROLL_MULTIPLIER = 18;
const FRAME_PATH = (i: number) => `/zip_club/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;

export const SPORT_SEGMENTS: SportSegment[] = [
  { id: 'cricket', start: 0, end: 40, captionId: 'caption-cricket' },
  { id: 'football', start: 41, end: 85, captionId: 'caption-football' },
  { id: 'pickleball', start: 86, end: 130, captionId: 'caption-pickleball' },
  { id: 'tabletennis', start: 131, end: 190, captionId: 'caption-tabletennis' },
  { id: 'badminton', start: 191, end: 232, captionId: 'caption-badminton' },
];

export function useFrameSequence() {
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [activeSport, setActiveSport] = useState<SportId | null>(null);

  const introRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const animationRequestedRef = useRef(false);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = framesRef.current[index];
    if (!ctx || !img || !img.complete) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const fw = img.naturalWidth || 1456;
    const fh = img.naturalHeight || 816;
    const scale = Math.max(vw / fw, vh / fh);
    const dw = fw * scale;
    const dh = fh * scale;
    const dx = (vw - dw) / 2;
    const dy = (vh - dh) / 2;

    ctx.clearRect(0, 0, vw, vh);
    ctx.drawImage(img, dx, dy, dw, dh);
  }, []);

  // Preload frames in controlled batches
  useEffect(() => {
    let isCancelled = false;
    let framesLoaded = 0;
    const CONCURRENCY_LIMIT = 8;
    const INITIAL_THRESHOLD = 25;

    const loadSingleFrame = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const image = new Image();
        const markDone = () => {
          if (!isCancelled) {
            framesLoaded += 1;
            const percent = Math.round((framesLoaded / TOTAL_FRAMES) * 100);
            setLoadingPercent(percent);
            if (framesLoaded >= INITIAL_THRESHOLD || framesLoaded === TOTAL_FRAMES) {
              setIsLoaded(true);
            }
          }
          resolve(image);
        };

        image.onload = markDone;
        image.onerror = markDone;
        image.src = FRAME_PATH(index + 1);
        framesRef.current[index] = image;
      });
    };

    const startPreloading = async () => {
      // Load frame 0 first and draw immediately
      await loadSingleFrame(0);
      if (isCancelled) return;
      drawFrame(0);

      // Queue remaining frames with concurrency control
      const remainingIndices = Array.from({ length: TOTAL_FRAMES - 1 }, (_, i) => i + 1);
      let pointer = 0;

      const worker = async () => {
        while (pointer < remainingIndices.length && !isCancelled) {
          const idx = remainingIndices[pointer++];
          await loadSingleFrame(idx);
        }
      };

      const workers = Array.from({ length: CONCURRENCY_LIMIT }, () => worker());
      await Promise.all(workers);

      if (!isCancelled) {
        setIsLoaded(true);
      }
    };

    startPreloading();

    // Fallback timer: max 3 seconds wait
    const timeout = setTimeout(() => {
      if (!isCancelled) setIsLoaded(true);
    }, 3000);

    return () => {
      isCancelled = true;
      clearTimeout(timeout);
    };
  }, [drawFrame]);

  const sizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    canvas.width = vw * (window.devicePixelRatio || 1);
    canvas.height = vh * (window.devicePixelRatio || 1);
    canvas.style.width = `${vw}px`;
    canvas.style.height = `${vh}px`;
    ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);

    drawFrame(currentFrame);
  }, [currentFrame, drawFrame]);

  // Initial draw and resize listener
  useEffect(() => {
    if (!isLoaded) return;

    sizeCanvas();
    window.addEventListener('resize', sizeCanvas);

    return () => window.removeEventListener('resize', sizeCanvas);
  }, [isLoaded, sizeCanvas]);

  // Scroll handler
  useEffect(() => {
    if (!isLoaded || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (isLoaded) {
        // Just draw first frame if reduced motion
        drawFrame(0);
        const animationFrame = window.requestAnimationFrame(() => setActiveSport(SPORT_SEGMENTS[0].id));
        return () => window.cancelAnimationFrame(animationFrame);
      }
      return;
    }

    const onScroll = () => {
      if (!introRef.current) return;
      const rect = introRef.current.getBoundingClientRect();
      // If we've scrolled past intro, don't calculate
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      if (!animationRequestedRef.current) {
        window.requestAnimationFrame(() => {
          const maxScroll = introRef.current!.offsetHeight - window.innerHeight;
          // Calculate progress 0 to 1
          let progress = -rect.top / maxScroll;
          progress = Math.max(0, Math.min(progress, 1));

          let targetFrame = Math.floor(progress * (TOTAL_FRAMES - 1));
          // Sanity check
          targetFrame = Math.max(0, Math.min(targetFrame, TOTAL_FRAMES - 1));

          if (targetFrame !== currentFrame) {
            setCurrentFrame(targetFrame);
            drawFrame(targetFrame);

            // Update active sport
            const active = SPORT_SEGMENTS.find(
              seg => targetFrame >= seg.start && targetFrame <= seg.end
            );
            if (active && active.id !== activeSport) {
              setActiveSport(active.id);
            }
          }
          animationRequestedRef.current = false;
        });
        animationRequestedRef.current = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Initial check
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, [isLoaded, currentFrame, activeSport, drawFrame]);

  // Set intro height based on total frames
  useEffect(() => {
    if (introRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      introRef.current.style.height = `${TOTAL_FRAMES * SCROLL_MULTIPLIER + window.innerHeight}px`;
    }
  }, []);

  return {
    loadingPercent,
    isLoaded,
    currentFrame,
    activeSport,
    introRef,
    canvasRef
  };
}
