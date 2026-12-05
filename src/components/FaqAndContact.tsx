'use client';

import { useState, type FormEvent } from 'react';
import { FAQS } from '@/data/catalog';
import { CONTACT, whatsappLink } from '@/data/contact';
import { Icon } from '@/components/Icon';
import { Section } from '@/components/Section';

export function FaqSection() {
  return (
    <Section
      id="faq"
      title="Frequently asked questions"
      note="Common questions about confidentiality, technical scope and pricing"
    >
      <div className="faq">
        {FAQS.map((faq, idx) => (
          <details key={faq.question} name="faq" open={idx === 0}>
            <summary>
              <h3>{faq.question}</h3>
              <Icon name="plus" size={16} />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

const DEFAULTS = {
  name: '',
  phone: '',
  email: '',
  organization: '',
  country: '',
  domain: 'Computer Science & AI',
  subject: 'Package 3: AI/ML Manuscript Readiness',
  timeline: 'Standard (5-7 Days)',
  budget: '',
  message: '',
};

const NEXT_STEPS = [
  'Strict NDA and confidentiality',
  'Written scope, timeline and fixed quote',
  'A domain advisor assigned to you directly',
];

export function ContactSection({ onShowToast }: ContactSectionProps) {
  const [form, setForm] = useState(DEFAULTS);

  const set = (key: keyof typeof DEFAULTS) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = whatsappLink(
      `*Stellarox Research - Research Inquiry*\n\n` +
        `• *Full name:* ${form.name || 'Client'}\n` +
        `• *Mobile number:* ${form.phone}\n` +
        `• *Professional email:* ${form.email}\n` +
        `• *Organization / institution:* ${form.organization || 'N/A'}\n` +
        `• *Country:* ${form.country}\n` +
        `• *Research domain:* ${form.domain}\n` +
        `• *Service required:* ${form.subject}\n` +
        `• *Expected timeline:* ${form.timeline}\n` +
        `• *Budget range:* ${form.budget || 'N/A'}\n` +
        `• *Project description:* ${form.message}`
    );

    // Opened inside the submit gesture: mobile browsers block a delayed window.open.
    window.open(url, '_blank', 'noopener,noreferrer');
    onShowToast('Inquiry prepared. Send it in the WhatsApp chat that just opened');
    setForm(DEFAULTS);
  };

  return (
    <Section
      id="contact"
      title="Send a research inquiry"
      tone="sheet"
      note="Share your project details for a written scope assessment and consultation"
      aside={
        <div className="sec-aside">
          <ul className="contact-list">
            <li>
              <Icon name="map-pin" />
              <div>
                <span className="meta-label">Office</span>
                <span>{CONTACT.address}</span>
              </div>
            </li>
            <li>
              <Icon name="phone" />
              <div>
                <span className="meta-label">Phone and WhatsApp</span>
                <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
              </div>
            </li>
            <li>
              <Icon name="mail" />
              <div>
                <span className="meta-label">Email</span>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </div>
            </li>
            <li>
              <Icon name="clock" />
              <div>
                <span className="meta-label">Consultation desk</span>
                <span>Direct review by email or WhatsApp, open 24/7</span>
              </div>
            </li>
          </ul>

          <p className="meta-label">What happens next</p>
          <ul className="check-list">
            {NEXT_STEPS.map((item) => (
              <li key={item}>
                <Icon name="check" size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn contact-wa"
          >
            <Icon name="chat" />
            Chat on WhatsApp
          </a>
        </div>
      }
    >
      <form className="card form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="cf-name">Full name</label>
            <input
              type="text"
              id="cf-name"
              className="input"
              autoComplete="name"
              placeholder="Dr. Rayhan Chowdhury"
              value={form.name}
              onChange={(e) => set('name')(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="cf-phone">Mobile number</label>
            <input
              type="tel"
              id="cf-phone"
              className="input"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+880 1877-601112"
              value={form.phone}
              onChange={(e) => set('phone')(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="cf-email">Professional email</label>
            <input
              type="email"
              id="cf-email"
              className="input"
              autoComplete="email"
              placeholder="scholar@university.edu"
              value={form.email}
              onChange={(e) => set('email')(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="cf-org">
              Organization or institution <span className="optional">optional</span>
            </label>
            <input
              type="text"
              id="cf-org"
              className="input"
              autoComplete="organization"
              placeholder="University or research lab"
              value={form.organization}
              onChange={(e) => set('organization')(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="cf-country">Country</label>
            <input
              type="text"
              id="cf-country"
              className="input"
              autoComplete="country-name"
              placeholder="Bangladesh"
              value={form.country}
              onChange={(e) => set('country')(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="cf-domain">Research domain</label>
            <select
              id="cf-domain"
              className="input"
              value={form.domain}
              onChange={(e) => set('domain')(e.target.value)}
            >
              <option value="Computer Science & AI">Computer science and AI</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Agriculture">Agriculture</option>
              <option value="Finance">Finance</option>
              <option value="Social Sciences">Social sciences</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="cf-subject">Service required</label>
            <select
              id="cf-subject"
              className="input"
              value={form.subject}
              onChange={(e) => set('subject')(e.target.value)}
            >
              <option value="Package 3: AI/ML Manuscript Readiness">
                Package 3: AI/ML manuscript readiness ($399–$699)
              </option>
              <option value="Package 2: ML Experiment Support">
                Package 2: ML experiment support ($499–$899)
              </option>
              <option value="Package 1: AI Research Foundation">
                Package 1: AI research foundation ($199–$299)
              </option>
              <option value="Package 4: AI Research Collaboration">
                Package 4: AI research collaboration ($1,000–$2,500+)
              </option>
              <option value="Technical Academic Language Editing">
                Technical academic language editing ($0.08/word)
              </option>
              <option value="ML / Deep Learning Implementation">
                ML or deep learning implementation ($250–$900)
              </option>
              <option value="IEEE / Springer / Elsevier Formatting">
                IEEE, Springer or Elsevier formatting ($50–$120)
              </option>
              <option value="Other AI/ML Research Inquiry">Other AI/ML research inquiry</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="cf-timeline">Expected timeline</label>
            <select
              id="cf-timeline"
              className="input"
              value={form.timeline}
              onChange={(e) => set('timeline')(e.target.value)}
            >
              <option value="Priority (24-48 Hours)">Priority, 24–48 hours</option>
              <option value="Express (3-4 Days)">Express, 3–4 days</option>
              <option value="Standard (5-7 Days)">Standard, 5–7 days</option>
              <option value="1-2 Weeks">1–2 weeks</option>
              <option value="1 Month+">1 month or more</option>
              <option value="Flexible / Discuss">Flexible, to discuss</option>
            </select>
          </div>

          <div className="field field-full">
            <label htmlFor="cf-budget">
              Budget range <span className="optional">optional</span>
            </label>
            <select
              id="cf-budget"
              className="input"
              value={form.budget}
              onChange={(e) => set('budget')(e.target.value)}
            >
              <option value="">Not specified</option>
              <option value="$100 - $300">$100–$300</option>
              <option value="$300 - $600">$300–$600</option>
              <option value="$600 - $1,000">$600–$1,000</option>
              <option value="$1,000 - $2,500+">$1,000–$2,500+</option>
              <option value="Custom / Discuss">Custom, to discuss</option>
            </select>
          </div>

          <div className="field field-full">
            <label htmlFor="cf-message">Project description</label>
            <textarea
              id="cf-message"
              className="input"
              placeholder="Research topic, objectives, dataset, target venue or technical requirements"
              value={form.message}
              onChange={(e) => set('message')(e.target.value)}
              required
            />
          </div>

          <div className="field field-full">
            <button type="submit" className="btn btn-ink btn-block">
              Send inquiry on WhatsApp
            </button>
          </div>
        </div>
      </form>
    </Section>
  );
}

const FOOTER_PACKAGES = [
  { href: '#pricing', label: 'AI research foundation' },
  { href: '#pricing', label: 'ML experiment support' },
  { href: '#pricing', label: 'AI/ML manuscript readiness' },
  { href: '#pricing', label: 'AI research collaboration' },
  { href: '#services', label: 'Full service catalogue' },
  { href: '#domains', label: 'Research domains' },
];

const FOOTER_SUPPORT = [
  { href: '#services', label: 'Dataset exploration and preprocessing' },
  { href: '#services', label: 'ML and deep learning implementation' },
  { href: '#services', label: 'Model optimization and tuning' },
  { href: '#services', label: 'Comparative baseline evaluation' },
  { href: '#services', label: 'IEEE, Springer and Elsevier formatting' },
  { href: '#services', label: 'Reviewer response consultation' },
  { href: '#ethics', label: 'Publication ethics and scope' },
];

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div className="ftr-brand">
            <a href="#top" className="ftr-logo" aria-label="Stellarox Research and AI, back to top">
              <span className="brand-name" style={{ color: 'var(--ink-on-dark)' }}>
                Stellarox Research
              </span>
              <span
                className="brand-code"
                style={{ color: 'var(--ink-on-dark-3)', borderLeftColor: 'var(--rule-dark-strong)' }}
              >
                DOC-SRX-2026
              </span>
            </a>
            <p>
              Specialized AI and machine learning research support for researchers, academics
              and research teams, covering research development, technical experimentation,
              manuscript improvement and publication readiness.
            </p>
            <ul className="ftr-inline">
              <li>
                <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>Email</a>
              </li>
            </ul>
          </div>

          <nav aria-label="Packages">
            <p className="ftr-title">Packages</p>
            <ul className="ftr-links">
              {FOOTER_PACKAGES.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Technical support">
            <p className="ftr-title">Technical support</p>
            <ul className="ftr-links">
              {FOOTER_SUPPORT.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="ftr-title">Dhaka office</p>
            <ul className="ftr-links">
              <li>{CONTACT.address}</li>
              <li>
                <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>Open 24/7</li>
            </ul>
          </div>
        </div>

        <div className="ftr-base">
          <p>&copy; 2026 Stellarox Research. Research. Intelligence. AI.</p>
          <ul className="ftr-inline">
            <li>
              <a href="#ethics">Publication ethics</a>
            </li>
            <li>
              <a href="#why-stellarox">Confidentiality and NDA</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
