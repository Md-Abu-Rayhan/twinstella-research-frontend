'use client';

import { useState } from 'react';
import { FAQS } from '@/data/catalog';
import { InquiryForm } from '@/components/InquiryForm';
import { Icon, type IconName } from '@/components/Icon';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-wrapper mint-surface" id="faq">
      <div className="container">
        <div className="faq-centered-wrap">
          <div className="faq-centered-head">
            <span className="section-eyebrow">Clarifications</span>
            <h2 className="section-headline">Frequently Asked Questions</h2>
            <p className="section-description">
              Common inquiries regarding our confidentiality protocols, technical scopes, compute billing, and pricing policies.
            </p>
          </div>

          <div className="faq-stack">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`faq-row-item${isOpen ? ' open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <div className="faq-q-wrap">
                      <span className="faq-q-num">Q0{idx + 1}</span>
                      <h3>{faq.question}</h3>
                    </div>
                    <span className="faq-toggle-plus" aria-hidden="true">
                      <span className="plus-bar plus-h" />
                      <span className="plus-bar plus-v" />
                    </span>
                  </button>
                  <div className="faq-content-body">
                    <div className="faq-content-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// Each row is one action; the whole row is the tap target on phones.
const CONTACT_ROWS: {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}[] = [
  { icon: 'mail', label: 'Email', value: 'contact@stellarox.com', href: 'mailto:contact@stellarox.com' },
  { icon: 'phone', label: 'Call', value: '+880 1877-601112', href: 'tel:+8801877601112' },
  {
    icon: 'chat',
    label: 'WhatsApp',
    value: '+880 1877-601112',
    href: 'https://wa.me/8801877601112',
    external: true,
  },
  {
    icon: 'map-pin',
    label: 'Office',
    value: 'House 3, Road 4/6, Block B, Section 12, Mirpur, Dhaka, Bangladesh',
  },
];

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

export function ContactSection({ onShowToast }: ContactSectionProps) {
  return (
    <section className="section-wrapper ivory-bg" id="contact">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-info">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-headline">Discuss Your Research</h2>
            <p className="contact-info-sub">
              A few details are enough to start. We review every inquiry and reply with next
              steps. You can also reach us directly.
            </p>

            <ul className="contact-list">
              {CONTACT_ROWS.map((row) => {
                const body = (
                  <>
                    <span className="contact-row-icon">
                      <Icon name={row.icon} size={18} />
                    </span>
                    <span className="contact-row-text">
                      <span className="contact-row-label">{row.label}</span>
                      <span className="contact-row-value">{row.value}</span>
                    </span>
                    {row.href && (
                      <span className="contact-row-arrow">
                        <Icon name="chevron-right" size={16} />
                      </span>
                    )}
                  </>
                );
                return (
                  <li key={row.label}>
                    {row.href ? (
                      <a
                        className="contact-row"
                        href={row.href}
                        {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="contact-row">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="contact-form-sheet">
            <InquiryForm
              idPrefix="cf"
              onSubmitted={(name) =>
                onShowToast(`Thank you, ${name}. Opening WhatsApp to send your inquiry…`)
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-brand-title">Stellarox Research</p>
            <p className="footer-brand-desc">
              AI and machine learning research support for researchers and research teams,
              from research development to publication readiness.
            </p>
          </div>

          <nav className="footer-col" aria-label="Footer">
            <p className="footer-col-title">Site</p>
            <ul className="footer-links">
              <li><a href="#services">Services</a></li>
              <li><a href="#pricing">Packages</a></li>
              <li><a href="#domains">Research Domains</a></li>
              <li><a href="#how-it-works">Process</a></li>
              <li><a href="#ethics">Publication Ethics</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </nav>

          <div className="footer-col">
            <p className="footer-col-title">Contact</p>
            <ul className="footer-links">
              <li><a href="mailto:contact@stellarox.com">contact@stellarox.com</a></li>
              <li><a href="tel:+8801877601112">+880 1877-601112</a></li>
              <li>
                <a href="https://wa.me/8801877601112" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://web.facebook.com/61591925615862/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
              <li className="footer-address">Mirpur, Dhaka, Bangladesh</li>
            </ul>
          </div>
        </div>

        <div className="footer-sub-bar">
          <span>&copy; 2026 Stellarox Research</span>
          <span>Research. Intelligence. AI.</span>
        </div>
      </div>
    </footer>
  );
}
