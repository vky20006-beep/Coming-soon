'use client';

import { useState } from 'react';
import { useRevealEffect } from '@/hooks/useReveal';
import { PricingDuration } from '@/types';
import { PRICING_CARDS } from '@/data/pricing';

export function Pricing() {
  useRevealEffect();
  const [activeDuration, setActiveDuration] = useState<PricingDuration>('all');

  return (
    <section className="section section--dark grain" id="pricing">
      <div className="container">
        <div className="section__header section__header--left reveal">
          <span className="section__label">Court Rates</span>
          <h2 className="section__title">Transparent pricing<span className="accent-dot">.</span></h2>
          <p className="section__desc">Hourly rates for professional turf, pitch, and court reservations. All slots include floodlight and equipment access.</p>
        </div>

        <div className="pricing-tabs reveal" id="pricing-tabs">
          <button 
            className={`pricing-tab ${activeDuration === 'all' ? 'is-active' : ''}`} 
            onClick={() => setActiveDuration('all')}
          >
            All Plans
          </button>
          <button 
            className={`pricing-tab ${activeDuration === 'hour' ? 'is-active' : ''}`}
            onClick={() => setActiveDuration('hour')}
          >
            Per Hour (₹30)
          </button>
          <button 
            className={`pricing-tab ${activeDuration === 'day' ? 'is-active' : ''}`}
            onClick={() => setActiveDuration('day')}
          >
            Per Day (₹300)
          </button>
          <button 
            className={`pricing-tab ${activeDuration === 'month' ? 'is-active' : ''}`}
            onClick={() => setActiveDuration('month')}
          >
            Per Month (₹3,000)
          </button>
        </div>

        <div className="pricing__grid stagger">
          {PRICING_CARDS.map((card, idx) => {
            let displayRate = card.defaultRate.val;
            let displayUnit = card.defaultRate.unit;
            let activeTier = card.defaultRate.duration;

            if (activeDuration === 'hour') {
              displayRate = card.tiers.hour;
              displayUnit = '/ hour';
              activeTier = 'hour';
            } else if (activeDuration === 'day') {
              displayRate = card.tiers.day;
              displayUnit = '/ day';
              activeTier = 'day';
            } else if (activeDuration === 'month') {
              displayRate = card.tiers.month;
              displayUnit = '/ month';
              activeTier = 'month';
            }

            return (
              <div key={idx} className="pricing-card reveal" data-card-index={idx}>
                <div className="pricing-card__header">
                  <div className="pricing-card__icon">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#00FF87" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20M2 12h20"></path></svg>
                  </div>
                  <h3 className="pricing-card__title">{card.title}</h3>
                </div>
                <div className="pricing-card__rate">
                  {displayRate} <span>{displayUnit}</span>
                </div>
                <div className="pricing-card__tiers">
                  <span className={`pricing-tier-pill ${activeTier === 'hour' ? 'is-active' : ''}`}>Hourly: {card.tiers.hour}</span>
                  <span className={`pricing-tier-pill ${activeTier === 'day' ? 'is-active' : ''}`}>Daily: {card.tiers.day}</span>
                  <span className={`pricing-tier-pill ${activeTier === 'month' ? 'is-active' : ''}`}>Monthly: {card.tiers.month}</span>
                </div>
                <ul className="pricing-card__features">
                  {card.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
