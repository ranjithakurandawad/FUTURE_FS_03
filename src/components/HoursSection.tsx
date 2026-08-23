import React from 'react';
import { Sun, Moon, CalendarCheck } from 'lucide-react';

export const HoursSection: React.FC = () => {
  return (
    <section id="timings" className="section-padding bg-dark">
      <div className="container">
        <div className="hours-header text-center">
          <span className="section-tag section-tag-light">WHEN TO VISIT</span>
          <h2 className="section-title section-title-light">Clinic Hours</h2>
          <p className="section-subtitle section-subtitle-light">
            Open every day of the week
          </p>
        </div>

        <div className="hours-container">
          <div className="everyday-badge">
            <CalendarCheck size={18} />
            <span>Open Every Day</span>
          </div>

          <div className="hours-grid">
            {/* Morning Shift Card */}
            <div className="time-card">
              <div className="time-icon-circle morning">
                <Sun size={28} />
              </div>
              <span className="shift-name">MORNING</span>
              <div className="time-display">
                <span className="time-big">10:30 AM</span>
                <span className="time-to">to</span>
                <span className="time-big">2:00 PM</span>
              </div>
            </div>

            {/* Evening Shift Card */}
            <div className="time-card">
              <div className="time-icon-circle evening">
                <Moon size={28} />
              </div>
              <span className="shift-name">EVENING</span>
              <div className="time-display">
                <span className="time-big">6:00 PM</span>
                <span className="time-to">to</span>
                <span className="time-big">9:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hours-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .hours-container {
          max-width: 720px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .everyday-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background-color: rgba(34, 160, 107, 0.25);
          border: 1px solid rgba(34, 160, 107, 0.4);
          color: #6ed6a7;
          font-weight: 700;
          font-size: 0.9rem;
          padding: 0.5rem 1.25rem;
          border-radius: var(--radius-pill);
          margin-bottom: 2rem;
        }

        .hours-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          width: 100%;
        }

        .time-card {
          background-color: var(--primary-card);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-md);
          padding: 2.25rem 1.75rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
          transition: transform 0.25s ease;
        }

        .time-card:hover {
          transform: translateY(-3px);
          border-color: rgba(34, 160, 107, 0.5);
        }

        .time-icon-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .time-icon-circle.morning {
          background-color: rgba(245, 158, 11, 0.15);
          color: #fbbf24;
        }

        .time-icon-circle.evening {
          background-color: rgba(99, 102, 241, 0.15);
          color: #818cf8;
        }

        .shift-name {
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.15em;
          color: #8bbfae;
          margin-bottom: 0.75rem;
        }

        .time-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.2rem;
        }

        .time-big {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          font-weight: 700;
          color: #ffffff;
        }

        .time-to {
          font-size: 0.8rem;
          color: #8bbfae;
          font-style: italic;
        }

        @media (max-width: 640px) {
          .hours-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }

          .time-card {
            padding: 1.75rem;
          }

          .time-big {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};
