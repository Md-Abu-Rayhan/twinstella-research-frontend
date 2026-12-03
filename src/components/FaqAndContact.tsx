'use client';

import { useState, type FormEvent } from 'react';
import { FAQS } from '@/data/catalog';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-wrapper mineral-bg" id="faq">
      <div className="container">
        <div className="faq-split">
          <div className="faq-split-lead">
            <span className="section-eyebrow">Clarifications</span>
            <h2 className="faq-split-title">Frequently Asked Questions</h2>
            <p className="faq-split-desc">
              Common inquiries regarding our confidentiality protocols, technical scopes, compute billing, and pricing policies.
            </p>
            <a href="#contact" className="btn btn-outline">
              <span>Ask a Specific Question</span>
            </a>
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
                    <h3>{faq.question}</h3>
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

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

export function ContactSection({ onShowToast }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [country, setCountry] = useState('');
  const [domain, setDomain] = useState('Computer Science & AI');
  const [subject, setSubject] = useState('Package 3: AI/ML Manuscript Readiness');
  const [timeline, setTimeline] = useState('Standard (5-7 Days)');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const waMsg = encodeURIComponent(
      `*Stellarox Research - Research Inquiry*\n\n` +
        `• *Full name:* ${name || 'Client'}\n` +
        `• *Mobile number:* ${phone}\n` +
        `• *Professional email:* ${email}\n` +
        `• *Organization / institution:* ${organization || 'N/A'}\n` +
        `• *Country:* ${country}\n` +
        `• *Research domain:* ${domain}\n` +
        `• *Service required:* ${subject}\n` +
        `• *Expected timeline:* ${timeline}\n` +
        `• *Budget range:* ${budget || 'N/A'}\n` +
        `• *Project description:* ${message}`
    );

    onShowToast('Inquiry prepared. Opening WhatsApp advisor...');
    setName('');
    setPhone('');
    setEmail('');
    setOrganization('');
    setCountry('');
    setDomain('Computer Science & AI');
    setSubject('Package 3: AI/ML Manuscript Readiness');
    setTimeline('Standard (5-7 Days)');
    setBudget('');
    setMessage('');

    setTimeout(() => {
      window.open(`https://wa.me/8801877601112?text=${waMsg}`, '_blank');
    }, 1000);
  };

  return (
    <section className="section-wrapper alt-bg" id="contact">
      <div className="container">
        <div className="contact-split-swapped">
          <div className="contact-form-panel">
            <h3 className="contact-form-title">Send a Research Inquiry</h3>
            <p className="contact-form-sub">
              Share your project details for a written scope assessment and consultation.
            </p>

            <form id="direct-contact-form" onSubmit={handleSubmit}>
              <div className="form-inputs-grid">
                <div>
                  <label htmlFor="cf-name" className="field-label">
                    Full name *
                  </label>
                  <input
                    type="text"
                    id="cf-name"
                    className="field-ctrl"
                    placeholder="e.g. Dr. Rayhan Chowdhury"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="cf-phone" className="field-label">
                    Mobile number *
                  </label>
                  <input
                    type="tel"
                    id="cf-phone"
                    className="field-ctrl"
                    placeholder="e.g. +880 1877-601112"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="cf-email" className="field-label">
                    Professional email *
                  </label>
                  <input
                    type="email"
                    id="cf-email"
                    className="field-ctrl"
                    placeholder="e.g. scholar@university.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="cf-org" className="field-label">
                    Organization or institution (optional)
                  </label>
                  <input
                    type="text"
                    id="cf-org"
                    className="field-ctrl"
                    placeholder="e.g. University / Research Lab"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="cf-country" className="field-label">
                    Country *
                  </label>
                  <input
                    type="text"
                    id="cf-country"
                    className="field-ctrl"
                    placeholder="e.g. Bangladesh / UK / USA"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="cf-domain" className="field-label">
                    Research domain *
                  </label>
                  <select
                    id="cf-domain"
                    className="field-ctrl"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                  >
                    <option value="Computer Science & AI">Computer Science &amp; AI</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Agriculture">Agriculture</option>
                    <option value="Finance">Finance</option>
                    <option value="Social Sciences">Social Sciences</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cf-subject" className="field-label">
                    Service required *
                  </label>
                  <select
                    id="cf-subject"
                    className="field-ctrl"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    <option value="Package 3: AI/ML Manuscript Readiness">
                      Package 3: AI/ML Manuscript Readiness ($399–$699)
                    </option>
                    <option value="Package 2: ML Experiment Support">
                      Package 2: ML Experiment Support ($499–$899)
                    </option>
                    <option value="Package 1: AI Research Foundation">
                      Package 1: AI Research Foundation ($199–$299)
                    </option>
                    <option value="Package 4: AI Research Collaboration">
                      Package 4: AI Research Collaboration ($1,000–$2,500+)
                    </option>
                    <option value="Technical Academic Language Editing">
                      Technical Academic Language Editing ($0.08/word)
                    </option>
                    <option value="ML / Deep Learning Implementation">
                      ML / Deep Learning Implementation ($250–$900)
                    </option>
                    <option value="IEEE / Springer / Elsevier Formatting">
                      IEEE / Springer / Elsevier Formatting ($50–$120)
                    </option>
                    <option value="Other AI/ML Research Inquiry">
                      Other AI/ML Research Inquiry
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cf-timeline" className="field-label">
                    Expected timeline *
                  </label>
                  <select
                    id="cf-timeline"
                    className="field-ctrl"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option value="Priority (24-48 Hours)">Priority (24–48 Hours)</option>
                    <option value="Express (3-4 Days)">Express (3–4 Days)</option>
                    <option value="Standard (5-7 Days)">Standard (5–7 Days)</option>
                    <option value="1-2 Weeks">1–2 Weeks</option>
                    <option value="1 Month+">1 Month+</option>
                    <option value="Flexible / Discuss">Flexible / Discuss</option>
                  </select>
                </div>

                <div className="input-full">
                  <label htmlFor="cf-budget" className="field-label">
                    Budget range (optional)
                  </label>
                  <select
                    id="cf-budget"
                    className="field-ctrl"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    <option value="">Select budget range (optional)</option>
                    <option value="$100 - $300">$100 – $300</option>
                    <option value="$300 - $600">$300 – $600</option>
                    <option value="$600 - $1,000">$600 – $1,000</option>
                    <option value="$1,000 - $2,500+">$1,000 – $2,500+</option>
                    <option value="Custom / Discuss">Custom / Discuss</option>
                  </select>
                </div>

                <div className="input-full">
                  <label htmlFor="cf-message" className="field-label">
                    Project description *
                  </label>
                  <textarea
                    id="cf-message"
                    className="field-ctrl field-textarea"
                    placeholder="Describe your research topic, objectives, dataset, target venue, or technical requirements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <div className="input-full">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    <span>Submit Academic Inquiry</span>
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="contact-office-card">
            <div>
              <span className="obs-eyebrow-cyan" style={{ display: 'block', marginBottom: '8px' }}>
                Office &amp; Consultations
              </span>
              <h3 className="office-info-title">Stellarox Research</h3>
              <p className="office-info-sub">
                Reach out directly to discuss manuscript scope, technical experimentation, or international research collaboration.
              </p>

              <div className="office-address-list">
                <div className="address-line-item">
                  <i className="fa-solid fa-location-dot address-icon" />
                  <div className="address-data">
                    <h4>Office Address</h4>
                    <p>House 3, Road 4/6, Block B, Section 12, Mirpur, Dhaka, Bangladesh</p>
                  </div>
                </div>

                <div className="address-line-item">
                  <i className="fa-solid fa-phone address-icon" />
                  <div className="address-data">
                    <h4>Direct Phone / WhatsApp</h4>
                    <p>
                      <a href="tel:01877601112">+880 1877-601112</a>
                    </p>
                  </div>
                </div>

                <div className="address-line-item">
                  <i className="fa-solid fa-envelope address-icon" />
                  <div className="address-data">
                    <h4>Official Email</h4>
                    <p>
                      <a href="mailto:contact@stellarox.com">contact@stellarox.com</a>
                    </p>
                  </div>
                </div>

                <div className="address-line-item">
                  <i className="fa-solid fa-globe address-icon" />
                  <div className="address-data">
                    <h4>Official Domain</h4>
                    <p>
                      <a
                        href="https://www.stellarox.com"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        stellarox.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="address-line-item">
                  <i className="fa-solid fa-clock address-icon" />
                  <div className="address-data">
                    <h4>Consultation Desk</h4>
                    <p>Direct review via email or WhatsApp</p>
                  </div>
                </div>
              </div>

              <div className="office-assurance-box">
                <h4>What Happens Next</h4>
                <ul>
                  <li>
                    <i className="fa-solid fa-shield-halved" />
                    <span>100% Strict NDA &amp; Confidentiality</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-file-contract" />
                    <span>Written Scope, Timeline &amp; Fixed Quote</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-user-graduate" />
                    <span>Direct Domain Advisor Assignment</span>
                  </li>
                </ul>
              </div>
            </div>

            <div style={{ marginTop: '24px' }}>
              <a
                href="https://wa.me/8801877601112"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%' }}
              >
                <i className="fa-brands fa-whatsapp" />
                <span>Open Direct WhatsApp Consultation</span>
              </a>
            </div>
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
        <div className="footer-columns-grid">
          <div>
            <h3 className="footer-brand-title">Stellarox Research</h3>
            <p className="footer-brand-desc">
              Specialized AI and machine learning research support for researchers, academics and research teams — covering research development, technical experimentation, manuscript improvement and publication readiness.
            </p>
            <div className="footer-social-row">
              <a
                href="https://web.facebook.com/61591925615862/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                title="Facebook"
              >
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a
                href="https://wa.me/8801877601112"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                title="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp" />
              </a>
              <a
                href="mailto:contact@stellarox.com"
                className="footer-social-btn"
                title="Email"
              >
                <i className="fa-solid fa-envelope" />
              </a>
              <a
                href="https://www.stellarox.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                title="Website"
              >
                <i className="fa-solid fa-globe" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">Core Packages</h4>
            <div className="footer-links-col">
              <a href="#pricing">AI Research Foundation ($199–$299)</a>
              <a href="#pricing">ML Experiment Support ($499–$899)</a>
              <a href="#pricing">AI/ML Manuscript Readiness ($399–$699)</a>
              <a href="#pricing">AI Research Collaboration ($1,000–$2,500+)</a>
              <a href="#services">Full 31-Service Catalogue</a>
              <a href="#domains">Specialized AI Domains</a>
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">Technical Support</h4>
            <div className="footer-links-col">
              <a href="#services">Dataset Exploration &amp; Preprocessing</a>
              <a href="#services">ML &amp; Deep Learning Implementation</a>
              <a href="#services">Model Optimization &amp; Tuning</a>
              <a href="#services">Comparative Baseline Evaluation</a>
              <a href="#services">IEEE / Springer / Elsevier Formatting</a>
              <a href="#services">Reviewer Rebuttal Consultation</a>
              <a href="#ethics">Publication Ethics &amp; Scope</a>
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">Dhaka Office</h4>
            <div className="footer-links-col">
              <p
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-inverse-muted)',
                  lineHeight: 1.5,
                }}
              >
                House 3, Road 4/6, Block B, Section 12, Mirpur, Dhaka, Bangladesh
              </p>
              <p
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-inverse-muted)',
                  marginTop: '6px',
                }}
              >
                Phone: +880 1877-601112
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-inverse-muted)' }}>
                Email: contact@stellarox.com
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-inverse-muted)' }}>
                Hours: Always Open / 24-7
              </p>
            </div>
          </div>
        </div>

        <div className="footer-sub-bar">
          <div>
            &copy; 2026 Stellarox Research. All rights reserved. | Research. Intelligence. AI.
          </div>
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <a href="#ethics">Publication Ethics</a>
            <a href="#why-stellarox">Confidentiality &amp; NDA</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact Desk</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
