import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Service Delivery Policy — PLAYX Sports Club',
  description: 'Digital service delivery policy for PLAYX Sports Club turf and court reservations.',
};

export default function ServiceDeliveryPolicy() {
  return (
    <main className="section grain" style={{ paddingTop: 'clamp(6rem, 10vh, 8rem)' }}>
      <div className="container">
        <div className="section__header section__header--left">
          <span className="section__label">Fulfillment & Pass Delivery</span>
          <h1 className="section__title">Service Delivery Policy<span className="accent-dot">.</span></h1>
          <p className="section__desc">Details on how digital court booking confirmations and arena pass access are delivered.</p>
        </div>

        <div className="legal-card">
          <p className="legal-date">Last Updated: August 13, 2026</p>

          <h3 className="legal-heading">1. Nature of Service</h3>
          <p>PLAYX Sports Club provides indoor and outdoor sports facility access, including court, net, and turf time-slot reservations. <strong>All products offered on this platform are sports arena venue booking services, not physical goods.</strong></p>

          <h3 className="legal-heading">2. Instant Digital Pass Delivery</h3>
          <p>Upon successful payment completion via Razorpay:</p>
          <ul className="legal-list">
            <li><strong>Digital Confirmation Pass:</strong> Your slot confirmation pass containing your Booking Reference ID, Sport Name, Date, and Time Slot will be delivered <strong>immediately (within 1 to 5 minutes)</strong> via WhatsApp, SMS, or Email to the contact details provided during booking.</li>
            <li><strong>No Shipping Charges:</strong> Since all services are digitally fulfilled, no physical shipping or courier delivery fees apply.</li>
          </ul>

          <h3 className="legal-heading">3. Facility Check-In Procedure</h3>
          <p>To access your booked court or turf session at PLAYX Sports Club:</p>
          <ul className="legal-list">
            <li>Arrive at the PLAYX arena desk 10 minutes prior to your scheduled slot start time.</li>
            <li>Present your digital booking pass (on your mobile phone) or provide your registered phone number to our front desk staff for verification.</li>
          </ul>

          <h3 className="legal-heading">4. Non-Receipt of Booking Pass & Support</h3>
          <p>If you do not receive your digital booking confirmation pass within 15 minutes of payment completion:</p>
          <div className="legal-contact-box">
            <p><strong>PLAYX Customer Support Desk</strong></p>
            <p>📞 Phone / WhatsApp: 09651109988</p>
            <p>✉ Email: support@playx.in / hello@playx.in</p>
            <p>📍 Location: AIIMS Hospital, Plot No : T 78, near Mahadev Jharkhandi, Gorakhpur, UP 273008</p>
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <Link href="/" className="btn btn--secondary btn--sm">← Back to Home</Link>
        </div>
      </div>
    </main>
  );
}
