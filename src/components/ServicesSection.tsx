import {
  Activity,
  ArrowRight,
  FlaskConical,
  HeartPulse,
  Home,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import { CLINIC_SERVICES, UI_COPY } from '../data/clinicData';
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
    subline: {
      en: 'A broad spectrum of clinical and diagnostic services coordinated seamlessly under one roof.',
      hi: 'एक ही छत के नीचे विशेषज्ञ परामर्श, पैथोलॉजी जाँच और डे-केयर उपचार की समन्वित सुविधा।',
      mr: 'एकाच छताखाली तज्ज्ञ सल्ला, पॅथॉलॉजी तपासणी आणि डे-केयर उपचार समन्वयाने उपलब्ध.',
    },
    viewAll: {
      en: 'View Official Rate List',
      hi: 'आधिकारिक दर सूची देखें',
      mr: 'अधिकृत दरपत्रक पहा',
    },
    readMore: { en: 'Read More', hi: 'दर देखें', mr: 'दर पहा' },
  };

  return (
    <section id="services" className="py-14 sm:py-20 lg:py-[100px] bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="text-center max-w-[700px] mx-auto mb-9 sm:mb-[50px] space-y-3 sm:space-y-4">
          <p className="text-sm font-semibold text-[#0145F0]">
            {copy.eyebrow[language]}
          </p>
          <h2 className="text-[28px] sm:text-[36px] font-bold text-[#011139] tracking-tight leading-tight">
            {UI_COPY.sections.servicesTitle[language]}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
            {copy.subline[language]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CLINIC_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            return (
              <article
                key={service.id}
                className="rounded-[20px] bg-[#F5F7FC] border border-[#E5ECFD] p-5 sm:p-7 flex flex-col justify-between hover:border-[#0145F0]/40 transition-colors"
              >
                <div>
                  <div className="w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-[12px] bg-[#E5ECFD] text-[#0145F0] inline-flex items-center justify-center mb-4 sm:mb-6">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="text-lg sm:text-[22px] font-bold text-[#011139]">
                    {service.title[language]}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mt-2 sm:mt-3">
                    {service.description[language]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5ECFD] flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#011139] font-mono tabular-nums">
                    {service.meta[language]}
                  </span>
                  <button
                    type="button"
                    onClick={onRatesClick}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0145F0] hover:text-[#0039CC] cursor-pointer"
                  >
                    <span>{copy.readMore[language]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onRatesClick}
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {copy.viewAll[language]}
          </button>
        </div>
      </div>
    </section>
  );
}
