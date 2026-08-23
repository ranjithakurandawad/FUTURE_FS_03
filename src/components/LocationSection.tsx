import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Shri+Dhanwantari+Clinic,+Old+Bus+Stand,+Masur";

  return (
    <section id="location" className="section-padding bg-cream">
      <div className="container">
        <div className="location-header text-center">
          <span className="section-tag">FIND US</span>
          <h2 className="section-title">Our Location</h2>
          <p className="section-subtitle">
            Conveniently located at the central Old Bus Stand in Masur.
          </p>
        </div>

        <div className="location-wrapper">
          {/* Address Details Card */}
          <div className="address-card">
            <div className="pin-icon-box">
              <MapPin size={28} />
            </div>

            <div className="address-info">
              <h3 className="clinic-name-heading">Shri Dhanwantari Clinic</h3>
              <p className="address-text">Old Bus Stand, Masur</p>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-full directions-btn"
            >
              <Navigation size={18} />
              <span>Get Directions on Google Maps</span>
            </a>
          </div>

          {/* Interactive Map Visual Card */}
          <div className="map-visual-card">
            <div className="map-pattern-bg">
              <div className="map-marker-pin">
                <div className="pulse-ring"></div>
                <MapPin size={32} className="marker-icon" />
              </div>
              <div className="map-location-label">
                <strong>Old Bus Stand</strong>
                <span>Masur</span>
              </div>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="map-overlay-link"
            >
              <span>Open in Google Maps</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .location-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .location-wrapper {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .address-card {
          background-color: #ffffff;
          border: 1px solid var(--cream-border);
          border-radius: var(--radius-md);
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-shadow: var(--shadow-sm);
        }

        .pin-icon-box {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: var(--accent-mint);
          color: var(--accent-mint-text);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .clinic-name-heading {
          font-size: 1.5rem;
          color: var(--primary-dark);
          margin-bottom: 0.35rem;
        }

        .address-text {
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--text-muted);
          margin-bottom: 1.75rem;
        }

        .directions-btn {
          max-width: 380px;
        }

        .map-visual-card {
          position: relative;
          height: 240px;
          border-radius: var(--radius-md);
          overflow: hidden;
          background: #e5f0ec;
          border: 1px solid var(--cream-border);
          box-shadow: var(--shadow-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .map-pattern-bg {
          width: 100%;
          height: 100%;
          background-image: 
            radial-gradient(#145942 0.75px, transparent 0.75px), 
            radial-gradient(#145942 0.75px, #e5f0ec 0.75px);
          background-size: 30px 30px;
          background-position: 0 0, 15px 15px;
          opacity: 0.45;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .map-marker-pin {
          position: relative;
          color: var(--primary-dark);
          margin-bottom: 0.5rem;
        }

        .pulse-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background-color: rgba(34, 160, 107, 0.25);
          animation: pulse 2s infinite;
        }

        .marker-icon {
          position: relative;
          z-index: 2;
          color: var(--primary-dark);
        }

        .map-location-label {
          background-color: #ffffff;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-sm);
          box-shadow: var(--shadow-md);
          display: flex;
          flex-direction: column;
          align-items: center;
          border: 1px solid var(--cream-border);
          z-index: 2;
        }

        .map-location-label strong {
          font-size: 0.92rem;
          color: var(--primary-dark);
        }

        .map-location-label span {
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        .map-overlay-link {
          position: absolute;
          bottom: 14px;
          right: 14px;
          background-color: rgba(255, 255, 255, 0.95);
          color: var(--primary-dark);
          font-size: 0.82rem;
          font-weight: 700;
          padding: 0.45rem 0.9rem;
          border-radius: var(--radius-pill);
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          border: 1px solid var(--cream-border);
          transition: all 0.2s ease;
          z-index: 3;
        }

        .map-overlay-link:hover {
          background-color: var(--primary-dark);
          color: #ffffff;
        }

        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(1.6); opacity: 0; }
        }

        @media (max-width: 640px) {
          .address-card {
            padding: 1.5rem;
          }
          .directions-btn {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
