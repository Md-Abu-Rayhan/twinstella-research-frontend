'use client';

import { useCallback, useRef, useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import {
  ComplianceStrip,
  AiDomains,
  EthicsSection,
  WorkflowSection,
} from '@/components/DomainAndEthics';
import { PricingPackages } from '@/components/PricingPackages';
import { AboutSection } from '@/components/AboutSection';
import { ServiceCatalogue } from '@/components/ServiceCatalogue';
import { FaqSection, ContactSection, Footer } from '@/components/FaqAndContact';
import { ProjectModal, FloatingWhatsapp, ToastBar } from '@/components/ProjectModal';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  // Empty means the general "Discuss Your Research" form, with no category preselected.
  const [modalService, setModalService] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleOpenModal = useCallback((serviceKey = '') => {
    setModalService(serviceKey);
    setModalOpen(true);
  }, []);

  const handleShowToast = useCallback((message: string) => {
    setToastMsg(message);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 4000);
  }, []);

  return (
    <>
      <Header onOpenModal={handleOpenModal} />

      <main>
        {/* Order follows the implementation brief's nine-section homepage. */}
        <Hero onOpenModal={handleOpenModal} />
        <ComplianceStrip />
        <ServiceCatalogue onOpenModal={handleOpenModal} />
        <PricingPackages onOpenModal={handleOpenModal} />
        <AiDomains />
        <WorkflowSection />
        <EthicsSection />
        <AboutSection />
        <FaqSection />
        <ContactSection onShowToast={handleShowToast} />
      </main>

      <Footer />

      <ProjectModal
        isOpen={modalOpen}
        initialService={modalService}
        onClose={() => setModalOpen(false)}
        onShowToast={handleShowToast}
      />

      <FloatingWhatsapp />
      <ToastBar message={toastMsg} visible={toastVisible} />
    </>
  );
}
