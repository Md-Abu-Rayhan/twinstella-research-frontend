'use client';

import { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Packages' },
  { href: '#domains', label: 'Research Domains' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ onOpenModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Mobile only: the bar slides away on scroll down, leaving the menu button.
  const [barHidden, setBarHidden] = useState(false);
  const lastYRef = useRef(0);
  const navRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      const y = window.scrollY;
      const delta = y - lastYRef.current;
      lastYRef.current = y;
      if (y <= 80) setBarHidden(false);
      else if (delta > 4) setBarHidden(true);
      else if (delta < -4) setBarHidden(false);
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
    <header
      className={`site-header${scrolled ? ' scrolled' : ''}${barHidden && !mobileOpen ? ' is-hidden' : ''}`}
    >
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
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link" onClick={closeMobile}>
                {link.label}
              </a>
            ))}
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
              aria-label="Discuss Your Research"
              onClick={() => onOpenModal()}
            >
              <span className="cta-label-full">Discuss Your Research</span>
              <span className="cta-label-short">Discuss research</span>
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
