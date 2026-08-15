'use client';

import Image from 'next/image';
import { useRevealEffect } from '@/hooks/useReveal';
import { useTilt } from '@/hooks/useTilt';
import { SportCard } from '@/types';
import { SPORTS } from '@/data/sports';

function SportCardItem({ sport }: { sport: SportCard }) {
  const tiltRef = useTilt();

  return (
    <div className="sport-card reveal" data-sport={sport.id} ref={tiltRef}>
      <Image
        className="sport-card__img"
        src={sport.image}
        alt={`${sport.name} action at PLAYX`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      <div className="sport-card__overlay">
        <span className="sport-card__number">{sport.number}</span>
        <h3 className="sport-card__name">{sport.name}</h3>
        <div className="sport-card__detail">
          <p>{sport.description}</p>
          <div className="sport-card__facts">
            {sport.facts.map((fact, idx) => (
              <span key={idx} className="sport-card__fact">{fact}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Sports() {
  useRevealEffect();

  return (
    <section className="section section--dark grain" id="sports">
      <div className="container">
        <div className="section__header section__header--left reveal">
          <span className="section__label">What we play</span>
          <h2 className="section__title">Five disciplines<span className="accent-dot">.</span><br />One arena.</h2>
          <p className="section__desc">Every sport demands something different. Speed, precision, power, finesse — we train them all under one roof.</p>
        </div>
      </div>
      <div className="sports__grid stagger" id="sports-grid">
        {SPORTS.map(sport => (
          <SportCardItem key={sport.id} sport={sport} />
        ))}
      </div>
    </section>
  );
}
