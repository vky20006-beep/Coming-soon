import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy — PLAYX Sports Club',
  description: 'Cancellation and refund policy for PLAYX Sports Club court and turf reservations.',
};

export default function RefundCancellationPolicy() {
  return (
    <main className="section grain" style={{ paddingTop: 'clamp(6rem, 10vh, 8rem)' }}>
      <div className="container">
        <div className="section__header section__header--left">
          <span className="section__label">Cancellations & Refunds</span>
          <h1 className="section__title">Refund & Cancellation Policy<span className="accent-dot">.</span></h1>
          <p className="section__desc">Clear timelines and terms governing booking cancellations, refunds, and slot reschedules.</p>
        </div>

        <div className="legal-card">
          <p className="legal-date">Last Updated: August 13, 2026</p>

          <h3 className="legal-heading">1. Cancellation Timelines & Refund Eligibility</h3>
          <p>We understand that plans can change. Cancellations are subject to the following time-based refund criteria:</p>

          <div className="legal-highlight-box">
            <ul className="legal-list" style={{ marginBottom: 0 }}>
              <li><strong>Cancellations made 4+ Hours Before Slot Time:</strong> Eligible for a <strong>100% Full Refund</strong>. Refunds will be credited to the original payment source within <strong>5-7 business days</strong> via Razorpay.</li>
              <li><strong>Cancellations made Less Than 4 Hours Before Slot Time:</strong> <strong>Non-refundable</strong> due to court blocking and schedule allocation.</li>
            </ul>
          </div>

          <h3 className="legal-heading">2. Slot Rescheduling Policy</h3>
          <p>If you cannot attend your scheduled session but wish to avoid cancellation fees:</p>
          <ul className="legal-list">
            <li>Reschedule requests made at least <strong>2 hours before</strong> the slot start time are allowed free of charge, subject to court availability.</li>
            <li>Rescheduled slots must be utilized within 14 calendar days of the original booking date.</li>
          </ul>

          <h3 className="legal-heading">3. Facility-Initiated Cancellations</h3>
          <p>In the rare event that PLAYX Sports Club must cancel a booked session due to severe weather, facility maintenance, power outages, or technical issues, players will be offered a choice of:</p>
          <ul className="legal-list">
            <li>A <strong>100% Immediate Refund</strong> processed back to your original payment method.</li>
            <li>A <strong>Priority Free Reschedule</strong> to any available slot of equal value.</li>
          </ul>

          <h3 className="legal-heading">4. How to Request a Cancellation or Refund</h3>
          <p>To request a cancellation or refund, please submit your request along with your <strong>Booking Name, Registered Phone Number, and Date/Time of Slot</strong> to our support desk:</p>
          <div className="legal-contact-box">
            <p><strong>PLAYX Support Desk</strong></p>
            <p>📞 Phone / WhatsApp: 09651109988</p>
            <p>✉ Email: refunds@playx.in / hello@playx.in</p>
            <p>⏱ Support Hours: Mon — Sat: 5:30 AM — 10:00 PM | Sun: 7:00 AM — 8:00 PM</p>
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <Link href="/" className="btn btn--secondary btn--sm">← Back to Home</Link>
        </div>
      </div>
    </main>
  );
}
