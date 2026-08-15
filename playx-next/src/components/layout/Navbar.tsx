'use client';

import { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { NAV_LINKS } from '@/data/navigation';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), []);
  const { activeSection, isSolid } = useScrollSpy(sectionIds);
  const isPolicyPage = pathname !== '/';

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);

    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
      }
    }
  };

  if (isPolicyPage) {
    return (
      <nav className="nav nav--policy" role="navigation" aria-label="Policy page navigation">
        <div className="container nav__inner">
          <Link href="/" className="nav__logo">PLAY<span>X</span></Link>
          <Link href="/" className="btn btn--secondary btn--sm">← Back to Home</Link>
        </div>
      </nav>
    );
  }

  return (
    <>
      <nav className={`nav ${isSolid ? 'is-solid' : ''}`} id="nav" role="navigation" aria-label="Main navigation">
        <div className="container nav__inner">
          <Link href="#" className="nav__logo" onClick={(e) => handleLinkClick(e, '#')}>PLAY<span>X</span></Link>
          <div className="nav__links" id="nav-links">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className={`nav__link ${activeSection === link.id ? 'is-active' : ''}`}
                data-section={link.id}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="#booking" className="btn btn--primary btn--sm nav__cta" onClick={(e) => handleLinkClick(e, '#booking')}>
            Book Now
          </Link>
          <button
            className={`nav__toggle ${mobileOpen ? 'is-open' : ''}`}
            id="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      <div
        className={`nav__mobile-overlay ${mobileOpen ? 'is-visible' : ''}`}
        id="nav-mobile-overlay"
        onClick={() => setMobileOpen(false)}
      ></div>
      <div
        className={`nav__mobile-panel ${mobileOpen ? 'is-open' : ''}`}
        id="nav-mobile-panel"
        role="dialog"
        aria-label="Mobile navigation"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            className={`nav__link ${activeSection === link.id ? 'is-active' : ''}`}
            data-section={link.id}
            onClick={(e) => handleLinkClick(e, link.href)}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
}
