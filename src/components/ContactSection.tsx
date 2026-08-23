import { Phone, Clock } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="section-padding bg-cream">
      <div className="container">
        <div className="contact-header text-center">
          <span className="section-tag">GET IN TOUCH</span>
          <h2 className="section-title">Contact the Clinic</h2>
          <p className="section-subtitle">
            Call the clinic during working hours. We are open every day — morning and evening.
          </p>
        </div>

        <div className="contact-card-container">
          <div className="contact-card">
            <div className="contact-phone-icon">
              <Phone size={36} />
            </div>

            <span className="contact-label">Phone Number</span>

            <a href="tel:9740350125" className="phone-number-display">
              97403 50125
            </a>

            <a href="tel:9740350125" className="btn btn-primary btn-full call-now-main">
              <Phone size={20} />
              <span>Call Now</span>
            </a>

            <div className="contact-hours-subtext">
              <Clock size={16} className="subtext-icon" />
              <span>Available Every Day · Morning 10:30 AM–2:00 PM · Evening 6:00 PM–9:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .contact-card-container {
          max-width: 580px;
          margin: 0 auto;
        }

        .contact-card {
          background-color: var(--primary-dark);
          color: #ffffff;
          border-radius: var(--radius-lg);
          padding: 3rem 2.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-shadow: var(--shadow-lg);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .contact-phone-icon {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background-color: rgba(34, 160, 107, 0.25);
          color: #6ed6a7;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }

        .contact-label {
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #8bbfae;
          margin-bottom: 0.5rem;
        }

        .phone-number-display {
          font-family: var(--font-serif);
          font-size: 2.75rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 1.75rem;
          letter-spacing: 0.02em;
          transition: color 0.2s ease;
        }

        .phone-number-display:hover {
          color: #6ed6a7;
        }

        .call-now-main {
          margin-bottom: 1.75rem;
          font-size: 1.05rem;
          padding: 0.95rem 2rem;
        }

        .contact-hours-subtext {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: #a4c4b7;
          line-height: 1.4;
          background: rgba(0, 0, 0, 0.2);
          padding: 0.75rem 1.25rem;
          border-radius: var(--radius-sm);
          width: 100%;
        }

        .subtext-icon {
          color: var(--accent-green);
          flex-shrink: 0;
        }

        @media (max-width: 640px) {
          .contact-card {
            padding: 2.25rem 1.5rem;
          }

          .phone-number-display {
            font-size: 2.15rem;
          }
        }
      `}</style>
    </section>
  );
};
