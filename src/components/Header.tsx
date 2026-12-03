'use client';

import { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

export function TopNoticeBar() {
  return null;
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
      setScrolled(y > 12);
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
            className={`nav-menu${mobileOpen ? ' mobile-open' : ''}`}
            aria-label="Main Navigation"
          >
            <a href="#about" className="nav-item" onClick={closeMobile}>
              About
            </a>
            <a href="#pricing" className="nav-item" onClick={closeMobile}>
              Packages
            </a>
            <a href="#services" className="nav-item" onClick={closeMobile}>
              Services
            </a>
            <a href="#domains" className="nav-item" onClick={closeMobile}>
              Domains
            </a>
            <a href="#ethics" className="nav-item" onClick={closeMobile}>
              Ethics
            </a>
            <a href="#contact" className="nav-item" onClick={closeMobile}>
              Contact
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-primary open-modal-trigger"
              onClick={() => onOpenModal('manuscript')}
            >
              <span>Submit Project</span>
              <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: '0.75rem' }} />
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
