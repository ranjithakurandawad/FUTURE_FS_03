import React from 'react';
import { Phone, Navigation, Clock } from 'lucide-react';

export const MobileBottomBar: React.FC = () => {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Shri+Dhanwantari+Clinic,+Old+Bus+Stand,+Masur";

  return (
    <div className="mobile-bottom-bar" aria-label="Quick Action Bar">
      <a href="tel:9740350125" className="bottom-bar-action">
        <Phone size={18} />
        <span>CALL</span>
      </a>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bottom-bar-action"
      >
        <Navigation size={18} />
        <span>DIRECTIONS</span>
      </a>

      <a href="#contact" className="bottom-bar-action">
        <Clock size={18} />
        <span>CONTACT</span>
      </a>

      <style>{`
        .mobile-bottom-bar {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 999;
          background-color: #ffffff;
          border-top: 1px solid var(--cream-border);
          box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
          padding: 0.5rem 0.75rem;
        }

        .bottom-bar-action {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.25rem;
          padding: 0.4rem 0;
          color: var(--primary-dark);
          text-decoration: none;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          border-radius: var(--radius-sm);
          transition: background-color 0.2s ease;
        }

        .bottom-bar-action:hover, .bottom-bar-action:active {
          background-color: var(--accent-mint);
          color: var(--accent-mint-text);
        }

        .bottom-bar-action svg {
          color: var(--accent-green);
        }

        @media (max-width: 768px) {
          .mobile-bottom-bar {
            display: flex;
            justify-content: space-around;
            align-items: center;
          }

          body {
            padding-bottom: 60px;
          }
        }
      `}</style>
    </div>
  );
};
