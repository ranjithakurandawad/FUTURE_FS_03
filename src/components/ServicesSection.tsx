import React from 'react';
import { Stethoscope, BedDouble, Microscope, Activity } from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
}

export const ServicesSection: React.FC = () => {
  const services: ServiceItem[] = [
    {
      id: 'opd',
      title: 'OPD',
      subtitle: 'Outpatient Department',
      description: 'General outpatient consultation available every day during clinic hours.',
      icon: <Stethoscope size={28} />
    },
    {
      id: 'daycare',
      title: 'Day Care',
      subtitle: 'Day-stay medical services',
      description: 'Care and observation during the day, without overnight admission.',
      icon: <BedDouble size={28} />
    },
    {
      id: 'laboratory',
      title: 'Laboratory',
      subtitle: 'Diagnostic services',
      description: 'On-site laboratory and pathology testing services.',
      icon: <Microscope size={28} />
    },
    {
      id: 'ecg',
      title: 'ECG',
      subtitle: 'Electrocardiogram',
      description: 'Electrocardiogram recording available at the clinic.',
      icon: <Activity size={28} />
    }
  ];

  return (
    <section id="services" className="section-padding bg-cream">
      <div className="container">
        <div className="services-header text-center">
          <span className="section-tag">WHAT WE OFFER</span>
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Essential healthcare services provided with personal care and clinical accuracy.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-subtitle">{service.subtitle}</p>
              <p className="service-card-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .services-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.75rem;
        }

        .service-card {
          background-color: #ffffff;
          border: 1px solid var(--cream-border);
          border-radius: var(--radius-md);
          padding: 2.25rem 2rem;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-sm);
        }

        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: rgba(34, 160, 107, 0.4);
        }

        .service-icon-wrapper {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-sm);
          background-color: var(--accent-mint);
          color: var(--accent-mint-text);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }

        .service-card-title {
          font-size: 1.5rem;
          color: var(--primary-dark);
          margin-bottom: 0.25rem;
        }

        .service-card-subtitle {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent-green);
          margin-bottom: 0.85rem;
        }

        .service-card-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }

          .service-card {
            padding: 1.75rem 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};
