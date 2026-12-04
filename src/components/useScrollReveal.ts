'use client';

import { useEffect } from 'react';

// Blocks that rise in on their own.
const SINGLES =
  '.sec-head, .sec-body > .prose, .vm-card, .duo > *, .sub-title, .tabs, .svc-card, .form-card, .closing, .standards-row';
// Lists and grids whose children rise in one after another.
const GROUPS =
  '.figures-grid, .principles, .why-grid, .pk-grid, .gloss, .clauses, .steps, .faq, .ftr-grid';

const STAGGER_MS = 70;
const MAX_STEPS = 6;
const RUN_MS = 700;

/**
 * Fades and lifts content into place as it scrolls into view.
 * Anything already on screen at load is left alone, so nothing flashes,
 * and without JavaScript or with reduced motion the page simply shows.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = new Set<HTMLElement>();
    document.querySelectorAll<HTMLElement>(SINGLES).forEach((el) => targets.add(el));
    document.querySelectorAll<HTMLElement>(GROUPS).forEach((group) => {
      Array.from(group.children).forEach((child) => targets.add(child as HTMLElement));
    });

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        // Items that arrive together are staggered in reading order.
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left
          );

        entering.forEach((entry, idx) => {
          const el = entry.target as HTMLElement;
          const delay = Math.min(idx, MAX_STEPS) * STAGGER_MS;
          observer.unobserve(el);
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add('reveal-run');
          el.classList.remove('reveal-pending');
          timers.push(
            window.setTimeout(() => {
              el.classList.remove('reveal-run');
              el.style.transitionDelay = '';
            }, delay + RUN_MS)
          );
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    const fold = window.innerHeight * 0.92;
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < fold) return;
      el.classList.add('reveal-pending');
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      targets.forEach((el) => {
        el.classList.remove('reveal-pending', 'reveal-run');
        el.style.transitionDelay = '';
      });
    };
  }, []);
}
