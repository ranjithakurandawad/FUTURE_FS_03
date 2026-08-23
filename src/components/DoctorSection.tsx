import React from 'react';
import doctorPhoto from '../assets/doctor-photo.png';
import { Award, ShieldCheck, FileText, Calendar } from 'lucide-react';

export const DoctorSection: React.FC = () => {
  return (
    <section id="doctor" className="section-padding bg-cream">
      <div className="container">
        {/* Section Header */}
        <div className="text-center-wrapper">
          <span className="section-tag">MEET YOUR DOCTOR</span>
          <h2 className="section-title">Dr. Shri Ram Dixit</h2>
          <p className="doctor-role-subtitle">
            BAMS · General Practitioner
          </p>
        </div>

        {/* Doctor Profile Grid */}
        <div className="doctor-grid">
          {/* Doctor Photograph Card */}
          <div className="doctor-photo-card">
            <div className="photo-frame">
              <img
                src={doctorPhoto}
                alt="Dr. Shri Ram Dixit - General Practitioner at Shri Dhanwantari Clinic"
                className="doctor-img"
                loading="lazy"
              />
              <div className="reg-badge">
                <ShieldCheck size={14} />
                <span>REG. NO. 25111</span>
              </div>
            </div>
          </div>

          {/* Doctor Biography & Details */}
          <div className="doctor-info-content">
            <div className="doctor-badge-tag">General Practice Clinic</div>
            <h3 className="doctor-name-heading">Dr. Shri Ram Dixit</h3>
            <p className="doctor-qualifications">
              Bachelor of Ayurvedic Medicine and Surgery (BAMS)
            </p>

            <div className="bio-text">
              <p>
                Dr. Shri Ram Dixit holds a Bachelor of Ayurvedic Medicine and Surgery (BAMS) and practises as a General Practitioner at Shri Dhanwantari Clinic, Masur.
              </p>
              <p>
                The clinic offers OPD consultations, Day Care, Laboratory, and ECG services, and is open every day — morning and evening.
              </p>
            </div>

            {/* Quick Fact Grid */}
            <div className="doctor-facts-grid">
              <div className="fact-card">
                <Award className="fact-icon" size={20} />
                <div>
                  <span className="fact-label">QUALIFICATION</span>
                  <span className="fact-value">BAMS</span>
                </div>
              </div>

              <div className="fact-card">
                <ShieldCheck className="fact-icon" size={20} />
                <div>
                  <span className="fact-label">SPECIALISATION</span>
                  <span className="fact-value">General Practice</span>
                </div>
              </div>

              <div className="fact-card">
                <FileText className="fact-icon" size={20} />
                <div>
                  <span className="fact-label">REGISTRATION</span>
                  <span className="fact-value">25111</span>
                </div>
              </div>

              <div className="fact-card">
                <Calendar className="fact-icon" size={20} />
                <div>
                  <span className="fact-label">AVAILABILITY</span>
                  <span className="fact-value">Every Day</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .text-center-wrapper {
          text-align: center;
          margin-bottom: 3rem;
        }

        .doctor-role-subtitle {
          font-size: 1.1rem;
          color: var(--accent-green);
          font-weight: 600;
        }

        .doctor-grid {
          display: grid;
          grid-template-columns: 360px 1fr;
          gap: 3.5rem;
          align-items: center;
          background: #ffffff;
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          border: 1px solid var(--cream-border);
          box-shadow: var(--shadow-md);
        }

        .doctor-photo-card {
          width: 100%;
        }

        .photo-frame {
          position: relative;
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          border: 4px solid var(--accent-mint);
          background-color: var(--primary-dark);
          aspect-ratio: 4/5;
        }

        .doctor-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }

        .reg-badge {
          position: absolute;
          bottom: 12px;
          right: 12px;
          background-color: var(--primary-dark);
          color: #ffffff;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-pill);
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          border: 1px solid var(--accent-green);
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }

        .doctor-info-content {
          display: flex;
          flex-direction: column;
        }

        .doctor-badge-tag {
          display: inline-block;
          align-self: flex-start;
          background-color: var(--accent-mint);
          color: var(--accent-mint-text);
          font-size: 0.78rem;
          font-weight: 700;
          padding: 0.3rem 0.85rem;
          border-radius: var(--radius-pill);
          margin-bottom: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .doctor-name-heading {
          font-size: 2.25rem;
          color: var(--primary-dark);
          margin-bottom: 0.25rem;
        }

        .doctor-qualifications {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
        }

        .bio-text {
          color: var(--text-dark);
          font-size: 1.02rem;
          line-height: 1.65;
          margin-bottom: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .doctor-facts-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .fact-card {
          background-color: var(--cream-bg);
          border: 1px solid var(--cream-border);
          border-radius: var(--radius-sm);
          padding: 1rem 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .fact-icon {
          color: var(--accent-green);
          flex-shrink: 0;
        }

        .fact-label {
          display: block;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          margin-bottom: 0.15rem;
        }

        .fact-value {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--primary-dark);
        }

        @media (max-width: 900px) {
          .doctor-grid {
            grid-template-columns: 1fr;
            padding: 1.75rem;
            gap: 2rem;
          }

          .photo-frame {
            max-width: 320px;
            margin: 0 auto;
          }
        }

        @media (max-width: 520px) {
          .doctor-facts-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};
