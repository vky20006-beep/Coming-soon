'use client';

import { useState } from 'react';
import { useRevealEffect } from '@/hooks/useReveal';
import { showToast } from '@/components/ui/Toast';
import { CONTACT_INFO, SOCIAL_LINKS, MAP_EMBED_URL } from '@/data/contact';

export function Contact() {
  useRevealEffect();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Please fill in all fields.');
      return;
    }

    showToast('Message sent! We\'ll get back to you soon.');
    
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="section section--dark grain" id="contact">
      <div className="container">
        <div className="section__header section__header--left reveal">
          <span className="section__label">Get in touch</span>
          <h2 className="section__title">Find us. Reach out<span className="accent-dot">.</span></h2>
        </div>
        <div className="contact__grid">
          <div className="reveal">
            <div className="contact__map">
              <iframe 
                src={MAP_EMBED_URL}
                title="PLAYX location map" 
                loading="lazy"
              ></iframe>
            </div>
            <div className="contact__details">
              {CONTACT_INFO.map((item, idx) => (
                <div key={idx} className="contact__item">
                  <span className="contact__item-icon">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
            <div className="contact__socials">
              {SOCIAL_LINKS.map((s, idx) => (
                <a key={idx} href={s.href} className="social-link" aria-label={s.label}>
                  {s.abbr}
                </a>
              ))}
            </div>
          </div>
          
          <div className="contact__form-wrap reveal">
            <form className="contact__form" id="contact-form" noValidate onSubmit={handleSubmit}>
              <h3 className="contact__form-title">Send a message</h3>
              <div className="form-group">
                <label className="form-group__label" htmlFor="contact-name">Name</label>
                <input 
                  className="form-group__input" 
                  type="text" 
                  id="contact-name" 
                  placeholder="Your name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-group__label" htmlFor="contact-email">Email</label>
                <input 
                  className="form-group__input" 
                  type="email" 
                  id="contact-email" 
                  placeholder="Your email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-group__label" htmlFor="contact-message">Message</label>
                <textarea 
                  className="form-group__textarea" 
                  id="contact-message" 
                  placeholder="How can we help?" 
                  rows={4} 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
