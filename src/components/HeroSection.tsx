import { ArrowRight, Clock, Star } from 'lucide-react';
import { useState } from 'react';
import { CLINIC_INFO, DOCTORS, UI_COPY } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface HeroSectionProps {
  language: LanguageCode;
  onBookClick: () => void;
  onRatesClick: () => void;
}

export function HeroSection({
  language,
  onBookClick,
  onRatesClick,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const leadDoctor = DOCTORS[0];

  const copy = {
    patientsVal: '3,000+',
    patientsLabel: {
      en: 'Satisfied Patients',
      hi: 'संतुष्ट रोगी',
      mr: 'समाधानी रुग्ण',
    },
    supportVal: '24/7',
    supportLabel: {
      en: 'Medical Support',
      hi: 'चिकित्सा सहायता',
      mr: 'वैद्यकीय मदत',
    },
  };

  return (
    <section
      id="hero-banner"
      className="bg-[radial-gradient(65%_60%_at_50%_40%,#ffffff_30%,#e8eeff_100%)] pt-8 sm:pt-12 lg:pt-16 pb-10 lg:pb-0 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-6 lg:pb-20 space-y-6 sm:space-y-7 max-w-[640px] mx-auto lg:mx-0 text-center lg:text-left">
            <h1 className="text-[34px] sm:text-[46px] lg:text-[54px] font-bold text-[#011139] tracking-tight leading-[1.12] sm:leading-[1.1]">
              {CLINIC_INFO.heroHeadline[language]}
            </h1>

            <p className="text-[15px] sm:text-lg text-[#4B5563] leading-relaxed max-w-[520px] mx-auto lg:mx-0">
              {CLINIC_INFO.heroSubline[language]}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-3.5 pt-1">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {UI_COPY.hero.primaryCta[language]}
              </button>

              <button
                type="button"
                onClick={onRatesClick}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white hover:bg-[#F5F7FC] border border-[#CCD0FF] text-[#011139] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{UI_COPY.hero.secondaryCta[language]}</span>
                <ArrowRight className="w-4 h-4 text-[#0145F0]" />
              </button>
            </div>

            <div className="pt-2 grid grid-cols-2 sm:inline-grid sm:grid-cols-2 gap-3 sm:gap-4 max-w-[440px] mx-auto lg:mx-0">
              <div className="rounded-[18px] sm:rounded-[20px] bg-white border border-black/5 px-3.5 sm:px-5 py-3.5 flex items-center gap-2.5 sm:gap-3 shadow-xs text-left">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#E8EEFF] text-[#0145F0] inline-flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-[#0145F0]" />
                </div>
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-bold text-[#011139] font-mono tabular-nums leading-none">
                    {copy.patientsVal}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#4B5563] mt-1 leading-tight">
                    {copy.patientsLabel[language]}
                  </p>
                </div>
              </div>

              <div className="rounded-[18px] sm:rounded-[20px] bg-white border border-black/5 px-3.5 sm:px-5 py-3.5 flex items-center gap-2.5 sm:gap-3 shadow-xs text-left">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#E8EEFF] text-[#0145F0] inline-flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-bold text-[#011139] font-mono tabular-nums leading-none">
                    {copy.supportVal}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#4B5563] mt-1 leading-tight">
                    {copy.supportLabel[language]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end items-end">
            <div className="w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] rounded-[24px] lg:rounded-t-[30px] lg:rounded-b-none overflow-hidden border border-[#CCD0FF]/60 lg:border-b-0 bg-white shadow-sm aspect-[4/4.6] sm:aspect-[4/4.4]">
              {!imgError ? (
                <img
                  src={leadDoctor.photoUrl}
                  alt={leadDoctor.photoAlt}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: leadDoctor.photoPosition || 'center 16%' }}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#E8EEFF] text-[#011139] font-bold">
                  {CLINIC_INFO.brandShort}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
