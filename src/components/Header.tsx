'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Icon } from '@/components/Icon';

interface HeaderProps {
  onOpenModal: (serviceKey?: string, words?: string) => void;
}

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#pricing', label: 'Packages' },
  { href: '#services', label: 'Services' },
  { href: '#domains', label: 'Domains' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ onOpenModal }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    // The inline nav takes over at this width, so a stale open menu must not linger.
    const desktop = window.matchMedia('(min-width: 960px)');
    const handleResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKey);
    desktop.addEventListener('change', handleResize);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKey);
      desktop.removeEventListener('change', handleResize);
    };
  }, [menuOpen]);

  // A soft shadow separates the bar from the page once it has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openProject = () => {
    setMenuOpen(false);
    onOpenModal('manuscript');
  };

  return (
    <header className={`hdr${scrolled ? ' is-scrolled' : ''}`} ref={headerRef}>
      <div className="wrap hdr-row">
        <a href="#top" className="brand" aria-label="Stellarox Research and AI, back to top">
          <Image
            src="/assets/images/stellarox_logo.png"
            alt="Stellarox Research and AI"
            width={825}
            height={226}
            priority
            className="brand-logo"
          />
        </a>

        <nav className="hdr-nav" aria-label="Main">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hdr-actions">
          <button type="button" className="btn btn-ink btn-sm hdr-cta" onClick={openProject}>
            Submit a project
          </button>
          <button
            type="button"
            className="hdr-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="hdr-menu" id="site-menu">
          <nav className="wrap" aria-label="Menu">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <button type="button" className="btn btn-ink btn-block" onClick={openProject}>
              Submit a project
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
