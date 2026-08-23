import React from 'react';
import { Phone, MapPin, Clock, Navigation, CheckCircle2 } from 'lucide-react';

export const Hero: React.FC = () => {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Shri+Dhanwantari+Clinic,+Old+Bus+Stand,+Masur";

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content fade-in">
          {/* Status Badge */}
          <div className="badge-wrapper">
            <span className="open-badge">
              <span className="badge-dot"></span>
              Open Every Day
            </span>
          </div>

          {/* Main Title & Subtitle */}
          <h1 className="hero-title">
            Shri Dhanwantari <br />
            <span className="hero-title-accent">Clinic</span>
          </h1>

          <p className="hero-subtitle">
            General practice clinic at Old Bus Stand, Masur. Open every day — morning and evening.
          </p>

          {/* Key Quick Info Card */}
          <div className="hero-info-card">
            <div className="info-row">
              <MapPin size={20} className="info-icon" />
              <div>
                <span className="info-label">Address</span>
                <p className="info-value">Old Bus Stand, Masur</p>
              </div>
            </div>

            <div className="info-divider"></div>

            <div className="info-row">
              <Clock size={20} className="info-icon" />
              <div>
                <span className="info-label">Clinic Hours</span>
                <p className="info-value">
                  Morning: 10:30 AM – 2:00 PM<br />
                  Evening: 6:00 PM – 9:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hero-actions">
            <a href="tel:9740350125" className="btn btn-primary hero-btn">
              <Phone size={20} />
              <span>Call Now</span>
            </a>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary hero-btn"
            >
              <Navigation size={20} />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="trust-pills">
            <div className="trust-pill">
              <CheckCircle2 size={15} />
              <span>General Practitioner</span>
            </div>
            <div className="trust-pill">
              <CheckCircle2 size={15} />
              <span>On-Site Diagnostics</span>
            </div>
            <div className="trust-pill">
              <CheckCircle2 size={15} />
              <span>Daily Consultations</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          background-color: var(--primary-dark);
          background-image: 
            radial-gradient(circle at 80% 20%, rgba(34, 160, 107, 0.18) 0%, transparent 40%),
            radial-gradient(circle at 10% 80%, rgba(13, 84, 60, 0.4) 0%, transparent 50%);
          color: #ffffff;
          padding: 4.5rem 0 5rem 0;
          position: relative;
          overflow: hidden;
        }

        .hero-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .hero-content {
          max-width: 720px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .badge-wrapper {
          margin-bottom: 1.25rem;
        }

        .open-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background-color: rgba(34, 160, 107, 0.2);
          border: 1px solid rgba(34, 160, 107, 0.4);
          color: #6ed6a7;
          font-size: 0.85rem;
          font-weight: 600;
          padding: 0.4rem 1rem;
          border-radius: var(--radius-pill);
        }

        .badge-dot {
          width: 8px;
          height: 8px;
          background-color: #22a06b;
          border-radius: 50%;
          box-shadow: 0 0 10px #22a06b;
        }

        .hero-title {
          font-size: 3.25rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.1;
          margin-bottom: 1.25rem;
          letter-spacing: -0.02em;
        }

        .hero-title-accent {
          color: #6ed6a7;
          font-style: italic;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: #c9e0d6;
          line-height: 1.6;
          margin-bottom: 2.25rem;
          max-width: 600px;
        }

        .hero-info-card {
          width: 100%;
          max-width: 580px;
          background: rgba(7, 46, 33, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(12px);
          border-radius: var(--radius-md);
          padding: 1.5rem 1.75rem;
          margin-bottom: 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          text-align: left;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
        }

        .info-row {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .info-icon {
          color: var(--accent-green);
          margin-top: 0.2rem;
          flex-shrink: 0;
        }

        .info-label {
          display: block;
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #8bbfae;
          font-weight: 700;
          margin-bottom: 0.15rem;
        }

        .info-value {
          font-size: 0.98rem;
          color: #ffffff;
          font-weight: 500;
          line-height: 1.4;
        }

        .info-divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.08);
          width: 100%;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1rem;
          width: 100%;
          max-width: 480px;
          margin-bottom: 2rem;
        }

        .hero-btn {
          flex: 1;
          min-width: 200px;
        }

        .trust-pills {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.25rem;
        }

        .trust-pill {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.82rem;
          color: #a7d4c3;
          font-weight: 500;
        }

        .trust-pill svg {
          color: var(--accent-green);
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: 3.5rem 0 4rem 0;
          }

          .hero-title {
            font-size: 2.35rem;
          }

          .hero-subtitle {
            font-size: 1rem;
          }

          .hero-actions {
            flex-direction: column;
            width: 100%;
          }

          .hero-btn {
            width: 100%;
          }

          .hero-info-card {
            padding: 1.25rem;
          }
        }
      `}</style>
    </section>
  );
};
