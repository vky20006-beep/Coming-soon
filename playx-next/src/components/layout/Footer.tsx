'use client';

import { useState } from 'react';
import Link from 'next/link';
import { showToast } from '@/components/ui/Toast';
import {
  FOOTER_SPORTS_LINKS,
  FOOTER_QUICK_LINKS,
  FOOTER_LEGAL_LINKS
} from '@/data/navigation';
import { SOCIAL_LINKS } from '@/data/contact';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email.');
      return;
    }
    showToast('Subscribed! Welcome to the PLAYX list.');
    setEmail('');
  };

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">PLAY<span>X</span></div>
            <p className="footer__tagline">Five sports. One arena. No compromise.</p>
            <div className="footer__newsletter">
              <input
                type="email"
                placeholder="Your email for updates"
                aria-label="Email for newsletter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="button" id="newsletter-btn" onClick={handleSubscribe}>Subscribe</button>
            </div>
          </div>
          <div>
            <h5 className="footer__col-title">Sports</h5>
            {FOOTER_SPORTS_LINKS.map((link, i) => (
              <Link key={i} href={link.href} className="footer__link">{link.label}</Link>
            ))}
          </div>
          <div>
            <h5 className="footer__col-title">Quick Links</h5>
            {FOOTER_QUICK_LINKS.map((link, i) => (
              <Link key={i} href={link.href} className="footer__link">{link.label}</Link>
            ))}
          </div>
          <div>
            <h5 className="footer__col-title">Legal & Policy</h5>
            {FOOTER_LEGAL_LINKS.map((link, i) => (
              <Link key={i} href={link.href} className="footer__link">{link.label}</Link>
            ))}
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 PLAYX. All rights reserved.</span>
          <div className="footer__socials">
            {SOCIAL_LINKS.filter(s => s.abbr !== 'FB').map((s, i) => (
              <a key={i} href={s.href} className="social-link" aria-label={s.label}>{s.abbr}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
