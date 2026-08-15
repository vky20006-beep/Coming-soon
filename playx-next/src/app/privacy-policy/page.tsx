import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — PLAYX Sports Club',
  description: 'Privacy Policy for PLAYX Sports Club arena bookings and Razorpay payment processing.',
};

export default function PrivacyPolicy() {
  return (
    <main className="section grain" style={{ paddingTop: 'clamp(6rem, 10vh, 8rem)' }}>
      <div className="container">
        <div className="section__header section__header--left">
          <span className="section__label">Legal & Privacy</span>
          <h1 className="section__title">Privacy Policy<span className="accent-dot">.</span></h1>
          <p className="section__desc">How PLAYX Sports Club collects, protects, and manages your personal information.</p>
        </div>

        <div className="legal-card">
          <p className="legal-date">Last Updated: August 13, 2026</p>

          <h3 className="legal-heading">1. Information We Collect</h3>
          <p>When you book a court, arena slot, or contact PLAYX Sports Club, we collect the following personal information:</p>
          <ul className="legal-list">
            <li><strong>Contact Details:</strong> Your full name, phone number, and email address.</li>
            <li><strong>Booking Data:</strong> Selected sport, booking date, time slot, and arena court preferences.</li>
            <li><strong>Transaction Metadata:</strong> Payment reference numbers, booking status, and transaction timestamps generated via Razorpay.</li>
          </ul>

          <h3 className="legal-heading">2. How We Use Your Information</h3>
          <p>We use your information solely to deliver seamless sports club services, specifically:</p>
          <ul className="legal-list">
            <li>To reserve your requested court or turf slot and generate your digital pass.</li>
            <li>To process secure payment transactions via our payment gateway partner, Razorpay.</li>
            <li>To send instant booking confirmations, time-slot updates, or schedule alerts via WhatsApp, SMS, or Email.</li>
            <li>To respond to customer support inquiries and facility management requests.</li>
          </ul>

          <h3 className="legal-heading">3. Payment Gateway & Financial Security</h3>
          <p>All online payments on PLAYX Sports Club are processed securely through <strong>Razorpay</strong>. PLAYX Sports Club does not store, capture, or have access to your credit card numbers, debit card details, net banking credentials, or UPI PINs. All financial transactions are encrypted and handled strictly according to PCI-DSS security compliance standards.</p>

          <h3 className="legal-heading">4. Data Protection & Non-Disclosure Guarantee</h3>
          <p>We enforce strict physical, electronic, and operational safeguards to protect your personal data against unauthorized access, loss, or alteration. <strong>We have a strict non-disclosure policy: PLAYX Sports Club will never sell, rent, trade, or leak your personal contact information to any third-party marketing companies.</strong></p>

          <h3 className="legal-heading">5. Data Retention & Your Rights</h3>
          <p>We retain transaction records only for as long as necessary to fulfill booking obligations and statutory legal compliance. You have the right to request access to the personal data we hold or request corrections to your details by contacting our support team.</p>

          <h3 className="legal-heading">6. Privacy Queries & Contact Information</h3>
          <p>If you have any questions, concerns, or requests regarding this Privacy Policy, please reach out to us:</p>
          <div className="legal-contact-box">
            <p><strong>PLAYX Sports Club Privacy Desk</strong></p>
            <p>📍 AIIMS Hospital, Plot No : T 78, near Mahadev Jharkhandi, Mahadev Jharkhandi, Awas Vikas Colony, Rapti Nagar Phase-4, Gorakhpur, Uttar Pradesh 273008</p>
            <p>📞 Phone: 09651109988</p>
            <p>✉ Email: privacy@playx.in / hello@playx.in</p>
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <Link href="/" className="btn btn--secondary btn--sm">← Back to Home</Link>
        </div>
      </div>
    </main>
  );
}
