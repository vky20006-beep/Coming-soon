'use client';

import { createElement } from 'react';
import { useRevealEffect } from '@/hooks/useReveal';
import { FacilityCard } from '@/types';
import { FACILITIES } from '@/data/facilities';

function FacilityIcon({ iconSvg }: { iconSvg: FacilityCard['iconSvg'] }) {
  return (
    <svg
      viewBox={iconSvg.viewBox}
      width={iconSvg.width}
      height={iconSvg.height}
      fill={iconSvg.fill}
      stroke={iconSvg.stroke}
      strokeWidth={iconSvg.strokeWidth}
      strokeLinecap={iconSvg.strokeLinecap}
      strokeLinejoin={iconSvg.strokeLinejoin}
    >
      {iconSvg.paths.map((path, index) => createElement(path.tag, { key: index, ...path.props }))}
    </svg>
  );
}

export function Facilities() {
  useRevealEffect();

  return (
    <section className="section section--dark grain" id="facilities">
      <div className="container">
        <div className="section__header section__header--left reveal">
          <span className="section__label">The space</span>
          <h2 className="section__title">Engineered for<br />performance<span className="accent-dot">.</span></h2>
          <p className="section__desc">40,000 sq ft of purpose-built indoor sports infrastructure. Every surface, every light, every net — chosen with intention.</p>
        </div>

        <div className="facilities__grid stagger">
          {FACILITIES.map((facility, idx) => (
            <div key={idx} className="facility-card reveal" data-theme={facility.theme}>
              <div className="facility-card__icon-wrap">
                <FacilityIcon iconSvg={facility.iconSvg} />
              </div>
              <h3 className="facility-card__title">{facility.title}</h3>
              <div className="facility-card__divider"></div>
              <p className="facility-card__desc">{facility.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
