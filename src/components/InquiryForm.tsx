'use client';

import { useEffect, useState, type FormEvent } from 'react';

// The four categories from the implementation brief, plus an escape hatch.
export const SERVICE_CATEGORIES = [
  'Research Development',
  'AI & ML Experimentation',
  'Manuscript & Publication Support',
  'Research Collaboration',
  'Not sure yet',
] as const;

// Buttons across the page open the form with a package or service key.
const CATEGORY_BY_KEY: Record<string, string> = {
  foundation: 'Research Development',
  experiments: 'AI & ML Experimentation',
  'data-prep': 'AI & ML Experimentation',
  'model-impl': 'AI & ML Experimentation',
  manuscript: 'Manuscript & Publication Support',
  'language-editing': 'Manuscript & Publication Support',
  'venue-format': 'Manuscript & Publication Support',
  'reviewer-response': 'Manuscript & Publication Support',
  collaboration: 'Research Collaboration',
};

export function categoryForKey(key?: string): string {
  return key ? CATEGORY_BY_KEY[key] ?? '' : '';
}

const CONTACT_METHODS = ['No preference', 'Email', 'WhatsApp', 'Video call'];

const WHATSAPP_NUMBER = '8801877601112';

interface InquiryFormProps {
  /** Keeps field ids unique when the form appears twice on the page. */
  idPrefix: string;
  initialCategory?: string;
  onSubmitted: (name: string) => void;
}

export function InquiryForm({ idPrefix, initialCategory = '', onSubmitted }: InquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [description, setDescription] = useState('');
  const [contactMethod, setContactMethod] = useState(CONTACT_METHODS[0]);
  const [whatsapp, setWhatsapp] = useState('');
  // Honeypot: hidden from people, so only bots fill it in.
  const [website, setWebsite] = useState('');

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const id = (field: string) => `${idPrefix}-${field}`;

  const reset = () => {
    setName('');
    setEmail('');
    setCountry('');
    setCategory(initialCategory);
    setDescription('');
    setContactMethod(CONTACT_METHODS[0]);
    setWhatsapp('');
    setWebsite('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (website) return;

    const lines = [
      '*Stellarox — Research Inquiry*',
      '',
      `• *Name:* ${name}`,
      `• *Work email:* ${email}`,
      `• *Country:* ${country}`,
      `• *Service category:* ${category}`,
      `• *Preferred contact:* ${contactMethod}${
        contactMethod === 'WhatsApp' && whatsapp ? ` (${whatsapp})` : ''
      }`,
      '',
      `*Project:* ${description}`,
    ];

    // Opened inside the submit handler so browsers don't treat it as a pop-up.
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
    onSubmitted(name);
    reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-inputs-grid">
        <div>
          <label htmlFor={id('name')} className="field-label">
            Full name *
          </label>
          <input
            type="text"
            id={id('name')}
            className="field-ctrl"
            autoComplete="name"
            placeholder="e.g. Dr. Michael Hasan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor={id('email')} className="field-label">
            Work email *
          </label>
          <input
            type="email"
            id={id('email')}
            className="field-ctrl"
            autoComplete="email"
            placeholder="e.g. michael@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor={id('country')} className="field-label">
            Country *
          </label>
          <input
            type="text"
            id={id('country')}
            className="field-ctrl"
            autoComplete="country-name"
            placeholder="e.g. United Kingdom"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor={id('category')} className="field-label">
            Service category *
          </label>
          <select
            id={id('category')}
            className="field-ctrl"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="" disabled>
              Select a category
            </option>
            {SERVICE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="input-full">
          <label htmlFor={id('description')} className="field-label">
            Short project description *
          </label>
          <textarea
            id={id('description')}
            className="field-ctrl field-textarea"
            placeholder="Your research topic, what you need help with, and any deadline."
            aria-describedby={id('description-hint')}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <p className="field-hint" id={id('description-hint')}>
            Please don&apos;t include confidential details or files here. We&apos;ll ask for
            anything we need after reviewing your inquiry.
          </p>
        </div>

        <div>
          <label htmlFor={id('contact')} className="field-label">
            Preferred contact method (optional)
          </label>
          <select
            id={id('contact')}
            className="field-ctrl"
            value={contactMethod}
            onChange={(e) => setContactMethod(e.target.value)}
          >
            {CONTACT_METHODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {contactMethod === 'WhatsApp' && (
          <div>
            <label htmlFor={id('whatsapp')} className="field-label">
              WhatsApp number (optional)
            </label>
            <input
              type="tel"
              id={id('whatsapp')}
              className="field-ctrl"
              autoComplete="tel"
              placeholder="e.g. +44 7700 900123"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
            />
          </div>
        )}

        <div className="field-honeypot" aria-hidden="true">
          <label htmlFor={id('website')}>Website</label>
          <input
            type="text"
            id={id('website')}
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="input-full">
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            <span>Send Inquiry</span>
          </button>
        </div>
      </div>
    </form>
  );
}
