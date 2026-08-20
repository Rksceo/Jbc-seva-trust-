'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ImpactStats from '@/components/ImpactStats';
import MissionVision from '@/components/MissionVision';
import SpreadingSmiles from '@/components/SpreadingSmiles';
import HowWeWork from '@/components/HowWeWork';
import FounderNote from '@/components/FounderNote';
import DonationPortal from '@/components/DonationPortal';
import EventsGallery from '@/components/EventsGallery';
import NewsAndVolunteer from '@/components/NewsAndVolunteer';
import ContactSection from '@/components/ContactSection';
import FAQsSection from '@/components/FAQsSection';
import CloudBackupDrawer from '@/components/CloudBackupDrawer';
import SEOInspector from '@/components/SEOInspector';
import SevaAIChat from '@/components/SevaAIChat';
import Footer from '@/components/Footer';

export default function Home() {
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [selectedCauseId, setSelectedCauseId] = useState<string | undefined>(undefined);
  const [cloudDrawerOpen, setCloudDrawerOpen] = useState(false);
  const [seoInspectorOpen, setSeoInspectorOpen] = useState(false);

  // Accessibility State
  const [fontSizeClass, setFontSizeClass] = useState<string>('text-base');
  const [highContrast, setHighContrast] = useState<boolean>(false);

  const handleOpenDonate = (causeId?: string) => {
    setSelectedCauseId(causeId);
    setDonateModalOpen(true);
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${fontSizeClass} ${highContrast ? 'dark bg-slate-950 text-white' : 'bg-slate-50/60 text-slate-900 dark:bg-slate-950 dark:text-slate-100'}`}>
      
      {/* Floating Navbar */}
      <Navbar
        onOpenDonate={handleOpenDonate}
        onOpenCloudLedger={() => setCloudDrawerOpen(true)}
        onOpenSEOInspector={() => setSeoInspectorOpen(true)}
        fontSizeClass={fontSizeClass}
        setFontSizeClass={setFontSizeClass}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
      />

      {/* Main Content Area */}
      <main className="space-y-6">
        {/* Hero Section */}
        <HeroSection
          onOpenDonate={handleOpenDonate}
          onOpenVolunteerModal={() => {
            const newsEl = document.getElementById('news');
            if (newsEl) newsEl.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Impact Numbers */}
        <ImpactStats />

        {/* Mission, Vision & 4 Core Pillars */}
        <MissionVision onOpenDonate={handleOpenDonate} />

        {/* Real Beneficiary Stories - Spreading Smiles, Changing Lives (From Screenshot) */}
        <SpreadingSmiles />

        {/* How We Work on the Ground (Needs Assessment, Partnerships, Transparency) */}
        <HowWeWork />

        {/* Past Events Gallery */}
        <EventsGallery />

        {/* Personal Note from Founder & Board of Trustees */}
        <FounderNote />

        {/* News, Press & Volunteer Opportunities */}
        <NewsAndVolunteer />

        {/* Accordion FAQs */}
        <FAQsSection />

        {/* Integrated Contact Form & Outreach */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenDonate={() => handleOpenDonate()}
        onOpenCloudLedger={() => setCloudDrawerOpen(true)}
        onOpenSEOInspector={() => setSeoInspectorOpen(true)}
      />

      {/* Donation Portal Modal */}
      <DonationPortal
        isOpen={donateModalOpen}
        onClose={() => setDonateModalOpen(false)}
        selectedCauseId={selectedCauseId}
      />

      {/* Cloud Server Backup & Ledger Drawer */}
      <CloudBackupDrawer
        isOpen={cloudDrawerOpen}
        onClose={() => setCloudDrawerOpen(false)}
      />

      {/* SEO & Schema Inspector Modal */}
      <SEOInspector
        isOpen={seoInspectorOpen}
        onClose={() => setSeoInspectorOpen(false)}
      />

      {/* Gemini AI Seva Assistant Chat Widget */}
      <SevaAIChat />

    </div>
  );
}
