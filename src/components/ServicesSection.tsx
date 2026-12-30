import {
  Activity,
  FlaskConical,
  HeartPulse,
  Home,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import { CLINIC_SERVICES } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface ServicesSectionProps {
  language: LanguageCode;
  onRatesClick: () => void;
}

const SERVICE_ICONS = [
  Stethoscope,
  FlaskConical,
  Activity,
  HeartPulse,
  Home,
  ShieldPlus,
];

export function ServicesSection({
  language,
  onRatesClick,
}: ServicesSectionProps) {
  const copy = {
    eyebrow: { en: 'Medical Services', hi: 'चिकित्सा सेवाएं', mr: 'वैद्यकीय सेवा' },
    title: {
      en: 'Our Services',
      hi: 'हमारी सेवाएं',
      mr: 'आमच्या सेवा',
    },
  };

  return (
    <section id="services" className="pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12 bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="text-center max-w-[540px] mx-auto mb-7 sm:mb-9 space-y-2">
          <p className="text-sm font-semibold text-[#0145F0]">
            {copy.eyebrow[language]}
          </p>
          <h2 className="text-[26px] sm:text-[34px] font-bold text-[#011139] tracking-tight leading-tight">
            {copy.title[language]}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {CLINIC_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            return (
              <button
                key={service.id}
                type="button"
                onClick={onRatesClick}
                className="group text-left rounded-[18px] sm:rounded-[20px] bg-[#F5F7FC] border border-[#E5ECFD] p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 hover:border-[#0145F0]/50 hover:bg-[#EEF3FF] transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] bg-[#E5ECFD] group-hover:bg-[#0145F0] text-[#0145F0] group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-[#011139] leading-snug truncate">
                    {service.title[language]}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#4B5563] mt-0.5 truncate">
                    {service.description[language]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
