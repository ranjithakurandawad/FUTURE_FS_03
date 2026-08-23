import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Column 1: Brand & Doctor Info */}
          <div className="footer-col brand-col">
            <div className="footer-brand-title">Shri Dhanwantari Clinic</div>
            <p className="footer-doc-info">
              Dr. Shri Ram Dixit, BAMS<br />
              <span className="doc-role">General Practitioner</span>
            </p>
            <p className="footer-reg-no">Registration No. 25111</p>

            <div className="footer-address">
              <MapPin size={16} className="footer-icon" />
              <span>Old Bus Stand, Masur</span>
            </div>

            <a href="tel:9740350125" className="footer-phone-link">
              <Phone size={16} className="footer-icon" />
              <span>97403 50125</span>
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col links-col">
            <h4 className="footer-col-heading">QUICK LINKS</h4>
            <ul className="footer-links-list">
              <li><a href="#doctor">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#timings">Timings</a></li>
              <li><a href="#location">Location</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Clinic Hours */}
          <div className="footer-col hours-col">
            <h4 className="footer-col-heading">CLINIC HOURS</h4>
            <div className="footer-hours-box">
              <div className="hours-row">
                <Clock size={16} className="footer-icon" />
                <span className="hours-days">Every Day</span>
              </div>
              <div className="hours-shift">
                <span className="shift-title">Morning:</span>
                <span className="shift-time">10:30 AM – 2:00 PM</span>
              </div>
              <div className="hours-shift">
                <span className="shift-title">Evening:</span>
                <span className="shift-time">6:00 PM – 9:00 PM</span>
              </div>
            </div>

            <a href="tel:9740350125" className="footer-call-pill">
              <Phone size={14} />
              <span>9740350125</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p>© Shri Dhanwantari Clinic</p>
        </div>
      </div>

      <style>{`
        .footer-section {
          background-color: var(--primary-darker);
          color: #d1e2da;
          padding: 4rem 0 2rem 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1.5fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-brand-title {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }

        .footer-doc-info {
          font-size: 0.95rem;
          color: #ffffff;
          font-weight: 600;
          margin-bottom: 0.25rem;
          line-height: 1.4;
        }

        .doc-role {
          color: #6ed6a7;
          font-weight: 500;
          font-size: 0.88rem;
        }

        .footer-reg-no {
          font-size: 0.8rem;
          color: #8bbfae;
          margin-bottom: 1.25rem;
        }

        .footer-address, .footer-phone-link {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.9rem;
          color: #d1e2da;
          margin-bottom: 0.6rem;
        }

        .footer-phone-link:hover {
          color: #ffffff;
        }

        .footer-icon {
          color: var(--accent-green);
          flex-shrink: 0;
        }

        .footer-col-heading {
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.15em;
          color: #8bbfae;
          margin-bottom: 1.25rem;

        }

        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .footer-links-list a {
          color: #d1e2da;
          font-size: 0.92rem;
          transition: color 0.2s ease;
        }

        .footer-links-list a:hover {
          color: var(--accent-green);
        }

        .footer-hours-box {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-sm);
          padding: 1rem;
          margin-bottom: 1rem;
        }

        .hours-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #ffffff;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 0.6rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .hours-shift {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          margin-bottom: 0.3rem;
        }

        .shift-title {
          color: #8bbfae;
        }

        .shift-time {
          color: #ffffff;
          font-weight: 600;
        }

        .footer-call-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background-color: var(--accent-green);
          color: #ffffff;
          padding: 0.5rem 1.25rem;
          border-radius: var(--radius-pill);
          font-size: 0.88rem;
          font-weight: 700;
          transition: background-color 0.2s ease;
        }

        .footer-call-pill:hover {
          background-color: var(--accent-green-hover);
        }

        .footer-bottom-bar {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 1.5rem;
          text-align: center;
          font-size: 0.85rem;
          color: #7a9c8f;
        }

        @media (max-width: 868px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </footer>
  );
};
