'use client';

import { useCallback, useRef, useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import {
  ComplianceStrip,
  MetricsStrip,
  AiDomains,
  EthicsSection,
  TechnicalSuite,
  WorkflowSection,
} from '@/components/DomainAndEthics';
import { PricingPackages } from '@/components/PricingPackages';
import { AboutSection, WhyStellaroxSection } from '@/components/AboutSection';
import { ServiceCatalogue } from '@/components/ServiceCatalogue';
import { FaqSection, ContactSection, Footer } from '@/components/FaqAndContact';
import { ProjectModal, FloatingWhatsapp, ToastBar } from '@/components/ProjectModal';
import { useScrollReveal } from '@/components/useScrollReveal';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('manuscript');
  const [modalWords, setModalWords] = useState('3500');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useScrollReveal();
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleOpenModal = useCallback((serviceKey = 'manuscript', words?: string) => {
    setModalService(serviceKey);
    if (words) setModalWords(words);
    setModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => setModalOpen(false), []);

  const handleShowToast = useCallback((message: string) => {
    setToastMsg(message);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 5000);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header onOpenModal={handleOpenModal} />

      <main id="main">
        <Hero onOpenModal={handleOpenModal} />
        <ComplianceStrip />
        <MetricsStrip />
        <AboutSection />
        <WhyStellaroxSection />
        <PricingPackages onOpenModal={handleOpenModal} />
        <ServiceCatalogue onOpenModal={handleOpenModal} />
        <AiDomains />
        <EthicsSection />
        <TechnicalSuite onOpenModal={handleOpenModal} />
        <WorkflowSection />
        <FaqSection />
        <ContactSection onShowToast={handleShowToast} />
      </main>

      <Footer />

      <ProjectModal
        isOpen={modalOpen}
        initialService={modalService}
        initialWords={modalWords}
        onClose={handleCloseModal}
        onShowToast={handleShowToast}
      />

      <FloatingWhatsapp />
      <ToastBar message={toastMsg} visible={toastVisible} />
    </>
  );
}
