import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './i18n/LanguageContext';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { CertificateModal } from './components/CertificateModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ExpertiseSection } from './sections/ExpertiseSection';
import { TechStackSection } from './sections/TechStackSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { CertificatesSection } from './sections/CertificatesSection';
import { ServicesSection } from './sections/ServicesSection';
import { ContactSection } from './sections/ContactSection';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedCertificateId, setSelectedCertificateId] = useState<string | null>(null);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#05070D] text-[#F5F7FA]">
          <AmbientBackground />
          <Navbar />

          <main>
            <HeroSection />
            <AboutSection />
            <ExpertiseSection />
            <TechStackSection />
            <ProjectsSection onSelectProject={setSelectedProjectId} />
            <ExperienceSection onSelectCertificate={setSelectedCertificateId} />
            <CertificatesSection onSelectCertificate={setSelectedCertificateId} />
            <ServicesSection />
            <ContactSection />
          </main>

          <Footer />
          <BackToTop />

          <ProjectModal
            projectId={selectedProjectId}
            onClose={() => setSelectedProjectId(null)}
          />
          <CertificateModal
            certificateId={selectedCertificateId}
            onClose={() => setSelectedCertificateId(null)}
          />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
