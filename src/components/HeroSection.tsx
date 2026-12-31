import { ArrowRight, Clock, Star } from 'lucide-react';
import { useState } from 'react';
import {
  CLINIC_INFO,
  DOCTORS,
  HERO_DOCTOR_CUTOUT,
  UI_COPY,
} from '../data/clinicData';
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

  const statsBlock = (className: string) => (
    <div className={className}>
      <div className="rounded-[16px] sm:rounded-[20px] bg-white border border-black/5 px-3 sm:px-5 py-3 sm:py-3.5 flex items-center gap-2.5 sm:gap-3 shadow-xs text-left">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#E8EEFF] text-[#0145F0] inline-flex items-center justify-center shrink-0">
          <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-[#0145F0]" />
        </div>
        <div className="min-w-0">
          <p className="text-sm sm:text-lg font-bold text-[#011139] font-mono tabular-nums leading-none">
            {copy.patientsVal}
          </p>
          <p className="text-[11px] sm:text-xs text-[#4B5563] mt-1 leading-tight truncate">
            {copy.patientsLabel[language]}
          </p>
        </div>
      </div>

      <div className="rounded-[16px] sm:rounded-[20px] bg-white border border-black/5 px-3 sm:px-5 py-3 sm:py-3.5 flex items-center gap-2.5 sm:gap-3 shadow-xs text-left">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#E8EEFF] text-[#0145F0] inline-flex items-center justify-center shrink-0">
          <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-sm sm:text-lg font-bold text-[#011139] font-mono tabular-nums leading-none">
            {copy.supportVal}
          </p>
          <p className="text-[11px] sm:text-xs text-[#4B5563] mt-1 leading-tight truncate">
            {copy.supportLabel[language]}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="hero-banner"
      className="bg-[radial-gradient(65%_60%_at_50%_40%,#ffffff_30%,#e8eeff_100%)] pt-5 sm:pt-10 lg:pt-14 pb-0 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-[30px]">
        <div className="grid grid-cols-12 gap-2 sm:gap-6 lg:gap-10 items-end">
          <div className="col-span-7 lg:col-span-6 pb-5 sm:pb-10 lg:pb-16 space-y-3 sm:space-y-5 lg:space-y-6 text-left">
            <h1 className="text-[22px] sm:text-[40px] lg:text-[54px] font-bold text-[#011139] tracking-tight leading-[1.12] sm:leading-[1.1]">
              {CLINIC_INFO.heroHeadline[language]}
            </h1>

            <p className="text-[12px] sm:text-base lg:text-lg text-[#4B5563] leading-snug sm:leading-relaxed max-w-[520px] line-clamp-3 sm:line-clamp-none">
              {CLINIC_INFO.heroSubline[language]}
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center h-9 sm:h-12 px-4 sm:px-7 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-[12px] sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {UI_COPY.hero.primaryCta[language]}
              </button>

              <button
                type="button"
                onClick={onRatesClick}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 h-9 sm:h-12 px-3.5 sm:px-6 rounded-full bg-white hover:bg-[#F5F7FC] border border-[#CCD0FF] text-[#011139] text-[12px] sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.hero.secondaryCta[language]}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0145F0] shrink-0" />
              </button>
            </div>

            {statsBlock('hidden lg:grid grid-cols-2 gap-4 pt-2 max-w-[440px]')}
          </div>

          <div className="col-span-5 lg:col-span-6 flex justify-end lg:justify-center items-end self-end">
            {!imgError ? (
              <img
                src={HERO_DOCTOR_CUTOUT}
                alt={leadDoctor.photoAlt}
                draggable={false}
                className="block h-[240px] sm:h-[360px] lg:h-[520px] xl:h-[560px] w-auto max-w-full object-contain object-bottom -mr-2 sm:mr-0 select-none"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="h-[240px] sm:h-[360px] lg:h-[460px] w-full flex items-center justify-center text-[#011139] font-bold text-sm">
                {CLINIC_INFO.brandShort}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compact stats row below hero on mobile/tablet so text + doctor stay side-by-side cleanly */}
      <div className="lg:hidden bg-white/80 border-t border-[#E5ECFD] px-4 sm:px-[30px] py-3.5">
        {statsBlock('max-w-[540px] mx-auto grid grid-cols-2 gap-2.5 sm:gap-4')}
      </div>
    </section>
  );
}
