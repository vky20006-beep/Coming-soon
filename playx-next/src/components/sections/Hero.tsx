'use client';

import { useFrameSequence, SPORT_SEGMENTS } from '@/hooks/useFrameSequence';
import { Loader } from '@/components/ui/Loader';
import { useEffect, useState } from 'react';
import { INTRO_CAPTIONS } from '@/data/sports';

export function Hero() {
  const { loadingPercent, isLoaded, activeSport, introRef, canvasRef } = useFrameSequence();
  const [scrollCueHidden, setScrollCueHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!introRef.current) return;
      const rect = introRef.current.getBoundingClientRect();
      const scrolled = -rect.top;
      const maxScroll = introRef.current.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrolled / maxScroll));

      if (!scrollCueHidden && progress > 0.05) {
        setScrollCueHidden(true);
      } else if (scrollCueHidden && progress <= 0.02) {
        setScrollCueHidden(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [scrollCueHidden, introRef]);

  return (
    <>
      <Loader percent={loadingPercent} isLoaded={isLoaded} />

      <section className="intro" id="intro" ref={introRef}>
        <div className="intro__sticky">
          <canvas className="intro__canvas" id="intro-canvas" aria-label="Sports animation" ref={canvasRef}></canvas>
          <div className="intro__overlay"></div>

          {/* Sport text overlays */}
          {INTRO_CAPTIONS.map((cap) => (
            <div
              key={cap.id}
              className={`intro__caption ${activeSport === cap.id ? 'is-visible' : ''}`}
              id={`caption-${cap.id}`}
            >
              <div className="intro__caption-sport">{cap.sportName}</div>
              <div className="intro__caption-text">
                {cap.tagline.split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    {i === 0 && <br />}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Sport progress indicator */}
          <div className="intro__progress" id="intro-progress">
            {SPORT_SEGMENTS.map(seg => (
              <div
                key={seg.id}
                className={`intro__progress-item ${activeSport === seg.id ? 'is-active' : ''}`}
                data-sport={seg.id}
              >
                <span className="intro__progress-label">
                  {seg.id === 'tabletennis' ? 'Table Tennis' : seg.id.charAt(0).toUpperCase() + seg.id.slice(1)}
                </span>
                <span className="intro__progress-tick"></span>
              </div>
            ))}
          </div>

          {/* Scroll cue */}
          <div className={`intro__scroll-cue ${scrollCueHidden ? 'is-hidden' : ''}`} id="scroll-cue">
            <span>Scroll to explore</span>
            <div className="intro__scroll-line"></div>
          </div>
        </div>
      </section>
    </>
  );
}
