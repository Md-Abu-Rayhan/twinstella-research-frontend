'use client';

import { useEffect, useRef, useState, type DragEvent, type FormEvent } from 'react';

interface ProjectModalProps {
  isOpen: boolean;
  initialService: string;
  initialWords: string;
  onClose: () => void;
  onShowToast: (message: string) => void;
}

const SERVICE_LABELS: Record<string, string> = {
  manuscript: 'Package 3: AI/ML Manuscript Readiness ($399–$699)',
  experiments: 'Package 2: ML Experiment Support ($499–$899)',
  foundation: 'Package 1: AI Research Foundation ($199–$299)',
  collaboration: 'Package 4: AI Research Collaboration ($1,000–$2,500+)',
  'language-editing': 'Technical Academic Language Editing ($0.08/word)',
  'model-impl': 'ML / Deep Learning Implementation ($250–$900)',
  'venue-format': 'IEEE / Springer / Elsevier Formatting ($50–$120)',
  'data-prep': 'Dataset Exploration & Preprocessing ($100–$350)',
  'reviewer-response': 'Reviewer Response Consultation ($100–$250)',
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

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  useEffect(() => {
    setWords(initialWords);
  }, [initialWords]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    setFileName(`Attached: ${file.name} (${Math.round(file.size / 1024)} KB)`);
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
    const serviceLabel = SERVICE_LABELS[service] || 'Academic Service';
    const waMsg = encodeURIComponent(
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

    onClose();
    onShowToast(`Thank you, ${name || 'Researcher'}. Connecting to Stellarox Academic Advisor...`);

    setTimeout(() => {
      window.open(`https://wa.me/8801877601112?text=${waMsg}`, '_blank');
    }, 1000);
  };

  return (
    <div
      className={`modal-backdrop${isOpen ? ' open' : ''}`}
      id="submit-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <button
          type="button"
          className="modal-dismiss"
          aria-label="Close dialog"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="modal-heading" id="modal-heading">
          Submit Project for Assessment
        </h2>
        <p className="modal-sub">
          Upload your manuscript draft, experimental notes, or dataset under our strict non-disclosure agreement.
        </p>

        <form id="modal-project-form" onSubmit={handleSubmit}>
          <div className="form-inputs-grid">
            <div>
              <label htmlFor="modal-name" className="field-label">
                Full Name *
              </label>
              <input
                type="text"
                id="modal-name"
                className="field-ctrl"
                placeholder="e.g. Dr. Michael Hasan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="modal-email" className="field-label">
                Email Address *
              </label>
              <input
                type="email"
                id="modal-email"
                className="field-ctrl"
                placeholder="e.g. michael@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="modal-phone" className="field-label">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                id="modal-phone"
                className="field-ctrl"
                placeholder="e.g. +880 1877-601112"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="modal-service" className="field-label">
                Service Required *
              </label>
              <select
                id="modal-service"
                className="field-ctrl"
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

            <div>
              <label htmlFor="modal-words" className="field-label">
                Estimated Word Count / Scope
              </label>
              <input
                type="number"
                id="modal-words"
                className="field-ctrl"
                placeholder="e.g. 4500"
                value={words}
                onChange={(e) => setWords(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="modal-deadline" className="field-label">
                Target Venue or Deadline
              </label>
              <input
                type="text"
                id="modal-deadline"
                className="field-ctrl"
                placeholder="e.g. IEEE Access / NeurIPS / 7 Days"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>

            <div className="input-full">
              <label className="field-label">
                Attach Manuscript or Scope Brief (Optional)
              </label>
              <div
                className="doc-upload-box"
                id="modal-dropzone"
                style={
                  isDragging ? { borderColor: 'var(--brand-blue)' } : undefined
                }
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                <i
                  className="fa-solid fa-cloud-arrow-up"
                  style={{
                    fontSize: '1.5rem',
                    color: 'var(--brand-blue)',
                    marginBottom: '0.35rem',
                  }}
                />
                <div className="upload-lead">Click or drag document here</div>
                <div className="upload-formats">
                  Supported: DOCX, DOC, PDF, LaTeX (.tex, .zip), CSV, Python (.py, .ipynb) - Max 50MB
                </div>
                {fileName && (
                  <div
                    id="modal-filename"
                    style={{
                      marginTop: '0.4rem',
                      fontSize: '0.8125rem',
                      color: 'var(--brand-blue)',
                      fontWeight: 600,
                    }}
                  >
                    {fileName}
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  id="modal-file-input"
                  style={{ display: 'none' }}
                  accept=".doc,.docx,.pdf,.tex,.zip,.csv,.sav,.xlsx,.py,.ipynb"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
              </div>
            </div>

            <div className="input-full">
              <label htmlFor="modal-notes" className="field-label">
                Specific Guidelines or Reviewer Remarks
              </label>
              <textarea
                id="modal-notes"
                className="field-ctrl field-textarea"
                placeholder="Detail your research questions, model architectures, target journal guidelines, or reviewer remarks..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="input-full">
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                <i className="fa-solid fa-lock" style={{ fontSize: '0.8rem' }} />
                <span>Send Securely under Non-Disclosure Agreement</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export function FloatingWhatsapp() {
  return (
    <a
      href="https://wa.me/8801877601112"
      target="_blank"
      rel="noopener noreferrer"
      className="float-whatsapp-anchor"
      title="Direct WhatsApp Consultation"
      aria-label="WhatsApp Advisor"
    >
      <i className="fa-brands fa-whatsapp" />
    </a>
  );
}

export function ToastBar({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div
      className={`toast-bar${visible ? ' visible' : ''}`}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}
