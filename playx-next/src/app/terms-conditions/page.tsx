import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions — PLAYX Sports Club',
  description: 'Terms and Conditions governing court reservations and facility usage at PLAYX Sports Club.',
};

export default function TermsConditions() {
  return (
    <main className="section grain" style={{ paddingTop: 'clamp(6rem, 10vh, 8rem)' }}>
      <div className="container">
        <div className="section__header section__header--left">
          <span className="section__label">Legal & Rules</span>
          <h1 className="section__title">Terms & Conditions<span className="accent-dot">.</span></h1>
          <p className="section__desc">General terms of service governing facility access, bookings, and court conduct at PLAYX Sports Club.</p>
        </div>

        <div className="legal-card">
          <p className="legal-date">Last Updated: August 13, 2026</p>

          <h3 className="legal-heading">1. Acceptance of Terms</h3>
          <p>By accessing the PLAYX Sports Club website, making an online court reservation, or utilizing our arena facilities, you agree to comply with and be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not proceed with your booking.</p>

          <h3 className="legal-heading">2. Accurate Booking Information</h3>
          <p>Users must provide accurate, current, and complete contact information (Full Name, Phone Number, and Email Address) during reservation. PLAYX Sports Club reserves the right to cancel bookings made using fictitious names, invalid phone numbers, or fraudulent payment details.</p>

          <h3 className="legal-heading">3. Booking Rules & Court Allocation</h3>
          <ul className="legal-list">
            <li>All court and turf slots are allocated on a first-come, first-served basis upon successful payment confirmation via Razorpay.</li>
            <li>Players must adhere strictly to their booked time slots. Extensions are subject to slot availability and additional hourly rates.</li>
            <li>Management reserves the right to reallocate court numbers within the same sport category if operational maintenance requires it.</li>
          </ul>

          <h3 className="legal-heading">4. Arena Conduct & Safety Rules</h3>
          <ul className="legal-list">
            <li><strong>Footwear:</strong> Players must wear appropriate non-marking sports shoes for indoor courts (Badminton, Table Tennis, Pickleball) and turf shoes for Football/Cricket. Barefoot play or high heels are strictly prohibited.</li>
            <li><strong>Equipment:</strong> Players are responsible for handling club nets, floodlights, and property with care. Any willful damage to facility infrastructure will be billed directly to the responsible party.</li>
            <li><strong>Substance Policy:</strong> Smoking, alcohol consumption, and illegal substances are strictly prohibited on PLAYX premises.</li>
          </ul>

          <h3 className="legal-heading">5. Liability & Injury Disclaimer</h3>
          <p>Sports activities carry inherent risks of physical exertion and accidental injury. PLAYX Sports Club, its management, and staff assume no liability for personal injuries, physical distress, or medical emergencies sustained by players or spectators during sessions. Players are advised to warm up adequately and play within their fitness limits. PLAYX is also not responsible for lost or stolen personal belongings left unattended in locker rooms or court areas.</p>

          <h3 className="legal-heading">6. Governing Law & Jurisdiction</h3>
          <p>These Terms and Conditions are governed by and construed in accordance with the laws of India. Any legal disputes or claims arising out of or in connection with PLAYX Sports Club services shall be subject to the exclusive jurisdiction of the competent courts in Gorakhpur, Uttar Pradesh, India.</p>

          <h3 className="legal-heading">7. Contact Information</h3>
          <div className="legal-contact-box">
            <p><strong>PLAYX Sports Club Management</strong></p>
            <p>📍 AIIMS Hospital, Plot No : T 78, near Mahadev Jharkhandi, Mahadev Jharkhandi, Awas Vikas Colony, Rapti Nagar Phase-4, Gorakhpur, Uttar Pradesh 273008</p>
            <p>📞 Phone: 09651109988</p>
            <p>✉ Email: hello@playx.in</p>
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <Link href="/" className="btn btn--secondary btn--sm">← Back to Home</Link>
        </div>
      </div>
    </main>
  );
}
