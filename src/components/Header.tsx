import React, { useState } from 'react';
import { Phone, Menu, X, MapPin, Clock } from 'lucide-react';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky-header">
      <div className="container header-content">
        {/* Brand Logo */}
        <a href="#hero" className="brand-logo" onClick={closeMenu}>
          <div className="logo-icon">
            <span>SDC</span>
          </div>
          <div className="brand-text">
            <span className="brand-title">Shri Dhanwantari</span>
            <span className="brand-sub">CLINIC</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <a href="#doctor" className="nav-link">About</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#timings" className="nav-link">Timings</a>
          <a href="#location" className="nav-link">Location</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        {/* Desktop Call Action */}
        <div className="desktop-action">
          <a href="tel:9740350125" className="header-call-btn">
            <Phone size={16} />
            <span>97403 50125</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-overlay" onClick={closeMenu}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <div className="brand-text">
                <span className="brand-title">Shri Dhanwantari</span>
                <span className="brand-sub">CLINIC</span>
              </div>
              <button className="close-btn" onClick={closeMenu} aria-label="Close menu">
                <X size={22} />
              </button>
            </div>

            <nav className="mobile-nav">
              <a href="#doctor" className="mobile-nav-link" onClick={closeMenu}>
                About Doctor
              </a>
              <a href="#services" className="mobile-nav-link" onClick={closeMenu}>
                Services
              </a>
              <a href="#timings" className="mobile-nav-link" onClick={closeMenu}>
                Clinic Hours
              </a>
              <a href="#location" className="mobile-nav-link" onClick={closeMenu}>
                Our Location
              </a>
              <a href="#contact" className="mobile-nav-link" onClick={closeMenu}>
                Contact Us
              </a>
            </nav>

            <div className="mobile-drawer-footer">
              <div className="drawer-info-item">
                <MapPin size={16} className="info-icon" />
                <span>Old Bus Stand, Masur</span>
              </div>
              <div className="drawer-info-item">
                <Clock size={16} className="info-icon" />
                <span>Open Every Day (Morning & Evening)</span>
              </div>

              <a href="tel:9740350125" className="btn btn-primary btn-full drawer-call-btn">
                <Phone size={18} />
                <span>Call 9740350125</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .sticky-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background-color: var(--primary-darker);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
        }

        .logo-icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, var(--accent-green), #146847);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-weight: 800;
          font-size: 0.85rem;
          letter-spacing: -0.5px;
          box-shadow: 0 2px 8px rgba(34, 160, 107, 0.3);
        }

        .brand-text {
          display: flex;
          flex-direction: column;
        }

        .brand-title {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.1;
          letter-spacing: -0.01em;
        }

        .brand-sub {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: #6ed6a7;
          margin-top: 2px;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-link {
          color: #d1e2da;
          font-weight: 500;
          font-size: 0.92rem;
          transition: color 0.2s ease;
        }

        .nav-link:hover {
          color: #ffffff;
        }

        .header-call-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background-color: rgba(34, 160, 107, 0.15);
          color: #6ed6a7;
          border: 1px solid rgba(34, 160, 107, 0.3);
          padding: 0.5rem 1.1rem;
          border-radius: var(--radius-pill);
          font-size: 0.88rem;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .header-call-btn:hover {
          background-color: var(--accent-green);
          color: #ffffff;
          border-color: var(--accent-green);
        }

        .mobile-toggle {
          display: none;
          color: #ffffff;
          padding: 0.5rem;
          border-radius: 8px;
        }

        /* Mobile Drawer Styles */
        .mobile-drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          z-index: 2000;
          display: flex;
          justify-content: flex-end;
          animation: fadeIn 0.2s ease-out;
        }

        .mobile-drawer {
          width: 85%;
          max-width: 340px;
          height: 100%;
          background-color: var(--primary-darker);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          box-shadow: -4px 0 25px rgba(0, 0, 0, 0.4);
        }

        .mobile-drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .close-btn {
          color: #a4c4b7;
          padding: 0.4rem;
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          padding: 1.5rem 0;
          flex: 1;
        }

        .mobile-nav-link {
          color: #e2ebe7;
          font-size: 1.05rem;
          font-weight: 500;
          padding: 0.85rem 0.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          transition: color 0.2s ease;
        }

        .mobile-nav-link:hover {
          color: var(--accent-green);
        }

        .mobile-drawer-footer {
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .drawer-info-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          color: #a4c4b7;
          font-size: 0.82rem;
        }

        .info-icon {
          color: var(--accent-green);
          flex-shrink: 0;
        }

        .drawer-call-btn {
          margin-top: 0.5rem;
        }

        @media (max-width: 868px) {
          .desktop-nav, .desktop-action {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
        }
      `}</style>
    </header>
  );
};
