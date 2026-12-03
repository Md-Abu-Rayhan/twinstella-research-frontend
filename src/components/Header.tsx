'use client';

import { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

export function TopNoticeBar() {
  return (
    <div className="top-utility-bar">
      <div className="container">
        <div className="top-utility-inner">
          <span className="utility-brand-note">
            Stellarox Research — Advisory, Experimentation &amp; Manuscript Governance
          </span>
          <span className="utility-contact-links">
            <a href="https://wa.me/8801877601112" target="_blank" rel="noopener noreferrer">
              +880 1877-601112
            </a>
            <span className="utility-sep" aria-hidden="true">/</span>
            <a href="mailto:contact@stellarox.com">contact@stellarox.com</a>
          </span>
        </div>
      </div>
    </div>
  );
}

export function Header({ onOpenModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
      rafId = 0;
    };
    const handleScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        mobileOpen &&
        navRef.current &&
        !navRef.current.contains(e.target as Node) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target as Node)
      ) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <div className="header-container">
          <a href="#" className="brand-anchor" title="Stellarox Research">
            <img
              src="/assets/images/stellarox_logo.png"
              alt="Stellarox Research"
              className="brand-logo-img"
            />
          </a>

          <nav
            ref={navRef}
            className={`nav-links-row${mobileOpen ? ' mobile-open' : ''}`}
            aria-label="Main Navigation"
          >
            <a href="#about" className="nav-link" onClick={closeMobile}>
              About
            </a>
            <a href="#pricing" className="nav-link" onClick={closeMobile}>
              Packages
            </a>
            <a href="#services" className="nav-link" onClick={closeMobile}>
              Services
            </a>
            <a href="#domains" className="nav-link" onClick={closeMobile}>
              Domains
            </a>
            <a href="#ethics" className="nav-link" onClick={closeMobile}>
              Ethics
            </a>
            <a href="#contact" className="nav-link" onClick={closeMobile}>
              Contact
            </a>
          </nav>

          <div className="header-actions">
            <a
              href="https://wa.me/8801877601112"
              target="_blank"
              rel="noopener noreferrer"
              className="header-wa-btn"
              aria-label="WhatsApp Consultation"
              title="Direct WhatsApp Consultation"
            >
              <i className="fa-brands fa-whatsapp" />
            </a>
            <button
              type="button"
              className="btn btn-primary btn-sm open-modal-trigger"
              onClick={() => onOpenModal('manuscript')}
            >
              <span>Submit Project</span>
            </button>
            <button
              ref={toggleRef}
              type="button"
              className="mobile-toggle"
              aria-label="Open Navigation"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'}`} />
            </button>
          </div>
        </div>
      </div>
      <div
        className="header-scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
