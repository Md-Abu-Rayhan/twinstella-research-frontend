'use client';

import { useEffect } from 'react';
import { InquiryForm, categoryForKey } from '@/components/InquiryForm';

interface ProjectModalProps {
  isOpen: boolean;
  initialService: string;
  onClose: () => void;
  onShowToast: (message: string) => void;
}

export function ProjectModal({ isOpen, initialService, onClose, onShowToast }: ProjectModalProps) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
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
          Discuss Your Research
        </h2>
        <p className="modal-sub">
          Tell us briefly about your project. We will review it and reply with next steps.
        </p>

        <InquiryForm
          idPrefix="modal"
          initialCategory={categoryForKey(initialService)}
          onSubmitted={(name) => {
            onClose();
            onShowToast(`Thank you, ${name}. Opening WhatsApp to send your inquiry…`);
          }}
        />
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
