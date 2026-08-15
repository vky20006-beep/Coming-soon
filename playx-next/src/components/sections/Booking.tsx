'use client';

import { useState } from 'react';
import { useRevealEffect } from '@/hooks/useReveal';
import { showToast } from '@/components/ui/Toast';
import { SPORT_OPTIONS, TIME_SLOT_OPTIONS } from '@/data/booking';

export function Booking() {
  useRevealEffect();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sport, setSport] = useState('');
  const [time, setTime] = useState('');
  const [minDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !sport || !date || !time) {
      showToast('Please select your sport, date, slot and fill contact fields.');
      return;
    }
    showToast(`Slot Reserved! Scan the QR Code on the right to PAY NOW.`);

    setName('');
    setPhone('');
    setSport('');
    setDate(minDate);
    setTime('');
  };

  return (
    <section className="section section--dark grain" id="booking">
      <div className="container">
        <div className="section__header section__header--left reveal">
          <span className="section__label">Reserve</span>
          <h2 className="section__title">Reserve your slot<span className="accent-dot">.</span></h2>
          <p className="section__desc">Select your sport, date, and time slot below to reserve your arena session.</p>
        </div>

        <div className="booking__grid">
          <form className="booking__form reveal" id="booking-form" noValidate onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-group__label" htmlFor="book-name">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  Full Name
                </label>
                <input
                  className="form-group__input"
                  type="text"
                  id="book-name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-group__label" htmlFor="book-phone">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  Phone Number
                </label>
                <input
                  className="form-group__input"
                  type="tel"
                  id="book-phone"
                  placeholder="09651109988"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-group__label" htmlFor="book-sport">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20M2 12h20"></path></svg>
                  Select Sport
                </label>
                <select
                  className="form-group__select"
                  id="book-sport"
                  value={sport}
                  onChange={(e) => setSport(e.target.value)}
                  required
                >
                  <option value="">Choose sport</option>
                  {SPORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-group__label" htmlFor="book-date">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                  Date
                </label>
                <input
                  className="form-group__input"
                  type="date"
                  id="book-date"
                  min={minDate}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row form-row--full">
              <div className="form-group">
                <label className="form-group__label" htmlFor="book-time">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  Select Time Slot
                </label>
                <select
                  className="form-group__select"
                  id="book-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                >
                  <option value="">Choose time slot</option>
                  {TIME_SLOT_OPTIONS.map((slot) => (
                    <option key={slot.value} value={slot.value}>{slot.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn--primary btn--booking-submit">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="m9 16 2 2 4-4"></path></svg>
              Confirm Reservation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
