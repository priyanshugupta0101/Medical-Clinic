/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ClinicFooter } from './components/ClinicFooter';
import { ClinicProvidesSection } from './components/ClinicProvidesSection';
import { DoctorProfileModal } from './components/DoctorProfileModal';
import { DoctorsSection } from './components/DoctorsSection';
import { FaqSection } from './components/FaqSection';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MapSection } from './components/MapSection';
import { RateCardSection } from './components/RateCardSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { SocialLinksSection } from './components/SocialLinksSection';
import { DoctorProfile, LanguageCode } from './types/clinic';

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorProfile | null>(null);
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<string | undefined>(
    undefined
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookDoctor = (doctorId: string) => {
    setPreselectedDoctorId(doctorId);
    scrollToSection('appointments');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#011139]">
      <Header
        language={language}
        onBookClick={() => scrollToSection('appointments')}
      />

      <main className="flex-1">
        <HeroSection
          language={language}
          onBookClick={() => scrollToSection('appointments')}
          onRatesClick={() => scrollToSection('rates')}
        />

        <ServicesSection
          language={language}
          onRatesClick={() => scrollToSection('rates')}
        />

        <ClinicProvidesSection language={language} />

        <RateCardSection
          language={language}
          onLanguageChange={setLanguage}
        />

        <DoctorsSection
          language={language}
          onSelectDoctor={(doc) => setSelectedDoctor(doc)}
        />

        <ReviewsSection language={language} />

        <AboutSection
          language={language}
          onViewGalleryClick={() => scrollToSection('gallery')}
        />

        <GallerySection language={language} />

        <FaqSection language={language} />

        <AppointmentSection
          language={language}
          preselectedDoctorId={preselectedDoctorId}
        />

        <SocialLinksSection language={language} />

        <MapSection language={language} />
      </main>

      <ClinicFooter language={language} />

      <DoctorProfileModal
        doctor={selectedDoctor}
        language={language}
        onClose={() => setSelectedDoctor(null)}
        onBookDoctor={handleBookDoctor}
      />
    </div>
  );
}
