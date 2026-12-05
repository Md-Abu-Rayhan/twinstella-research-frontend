'use client';

import { useEffect, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { CONTACT, whatsappLink } from '@/data/contact';
import { Icon } from '@/components/Icon';

interface ProjectModalProps {
  isOpen: boolean;
  initialService: string;
  initialWords: string;
  onClose: () => void;
  onShowToast: (message: string) => void;
}

const SERVICE_LABELS: Record<string, string> = {
  manuscript: 'Package 3: AI/ML manuscript readiness ($399–$699)',
  experiments: 'Package 2: ML experiment support ($499–$899)',
  foundation: 'Package 1: AI research foundation ($199–$299)',
  collaboration: 'Package 4: AI research collaboration ($1,000–$2,500+)',
  'language-editing': 'Technical academic language editing ($0.08/word)',
  'model-impl': 'ML or deep learning implementation ($250–$900)',
  'venue-format': 'IEEE, Springer or Elsevier formatting ($50–$120)',
  'data-prep': 'Dataset exploration and preprocessing ($100–$350)',
  'reviewer-response': 'Reviewer response consultation ($100–$250)',
};

export function ProjectModal({
  isOpen,
  initialService,
  initialWords,
  onClose,
  onShowToast,
}: ProjectModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [words, setWords] = useState(initialWords);
  const [deadline, setDeadline] = useState('');
  const [notes, setNotes] = useState('');
  const [fileName, setFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  useEffect(() => {
    setWords(initialWords);
  }, [initialWords]);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    // Wait for the panel to become visible before moving focus into it.
    const focusTimer = setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 60);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = '';
      opener?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    setFileName(`${file.name} (${Math.round(file.size / 1024)} KB)`);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const serviceLabel = SERVICE_LABELS[service] || 'Academic service';
    const url = whatsappLink(
      `*Stellarox Research - Project Assessment*\n\n` +
        `• *Client:* ${name || 'Researcher'}\n` +
        `• *Email:* ${email}\n` +
        `• *WhatsApp:* ${phone}\n` +
        `• *Service:* ${serviceLabel}\n` +
        `• *Scope:* ${words || 'N/A'} words\n` +
        `• *Target Venue / Deadline:* ${deadline || 'N/A'}\n` +
        `• *Notes:* ${notes}\n\n` +
        `Requesting formal assessment and quotation.`
    );

    // Opened inside the submit gesture: mobile browsers block a delayed window.open.
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
    onShowToast(
      fileName
        ? 'Send the message in WhatsApp, then attach your file in the same chat'
        : 'Send the message in the WhatsApp chat that just opened'
    );
  };

  return (
    <div
      className={`modal${isOpen ? ' is-open' : ''}`}
      id="submit-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" ref={panelRef}>
        <div className="modal-head">
          <div>
            <h2 id="modal-heading">Submit a project for assessment</h2>
            <p>
              Share your manuscript draft, experimental notes or dataset under our strict
              non-disclosure agreement.
            </p>
          </div>
          <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
            <Icon name="x" size={20} />
          </button>
        </div>

        <form id="modal-project-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="modal-name">Full name</label>
              <input
                ref={nameInputRef}
                type="text"
                id="modal-name"
                className="input"
                autoComplete="name"
                placeholder="Dr. Michael Hasan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="modal-email">Email address</label>
              <input
                type="email"
                id="modal-email"
                className="input"
                autoComplete="email"
                placeholder="michael@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="modal-phone">Phone or WhatsApp</label>
              <input
                type="tel"
                id="modal-phone"
                className="input"
                autoComplete="tel"
                inputMode="tel"
                placeholder="+880 1877-601112"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="modal-service">Service required</label>
              <select
                id="modal-service"
                className="input"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                {Object.entries(SERVICE_LABELS).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="modal-words">
                Estimated word count <span className="optional">optional</span>
              </label>
              <input
                type="number"
                id="modal-words"
                className="input"
                inputMode="numeric"
                min={0}
                placeholder="4500"
                value={words}
                onChange={(e) => setWords(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="modal-deadline">
                Target venue or deadline <span className="optional">optional</span>
              </label>
              <input
                type="text"
                id="modal-deadline"
                className="input"
                placeholder="IEEE Access, NeurIPS, 7 days"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>

            <div className="field field-full">
              <label htmlFor="modal-file-input">
                Manuscript or scope brief <span className="optional">optional</span>
              </label>
              <div
                className={`dropzone${isDragging ? ' is-dragging' : ''}`}
                id="modal-dropzone"
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                <Icon name="upload" size={20} />
                <p className="dropzone-lead">
                  {fileName || 'Choose a document, or drag one here'}
                </p>
                <p className="dropzone-hint">
                  {fileName
                    ? 'Noted. Attach this file in the WhatsApp chat that opens next'
                    : 'DOCX, PDF, LaTeX (.tex, .zip), CSV or Python (.py, .ipynb), up to 50 MB'}
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  id="modal-file-input"
                  className="sr-only"
                  tabIndex={-1}
                  accept=".doc,.docx,.pdf,.tex,.zip,.csv,.sav,.xlsx,.py,.ipynb"
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
              </div>
            </div>

            <div className="field field-full">
              <label htmlFor="modal-notes">
                Guidelines or reviewer remarks <span className="optional">optional</span>
              </label>
              <textarea
                id="modal-notes"
                className="input"
                placeholder="Research questions, model architectures, target journal guidelines or reviewer remarks"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="field field-full">
              <button type="submit" className="btn btn-ink btn-block">
                Continue on WhatsApp
              </button>
              <p className="form-hint">Covered by our non-disclosure agreement</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export function FloatingWhatsapp() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 460);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-float${pastHero ? ' is-shown' : ''}`}
      aria-label="Chat with an advisor on WhatsApp"
    >
      <Icon name="chat" />
      <span>WhatsApp</span>
    </a>
  );
}

export function ToastBar({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div className={`toast${visible ? ' is-visible' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
