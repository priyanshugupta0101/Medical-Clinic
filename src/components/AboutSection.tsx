import { Images } from 'lucide-react';
import { useState } from 'react';
import { CLINIC_INFO, HERO_CLINIC_IMAGE, UI_COPY } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface AboutSectionProps {
  language: LanguageCode;
  onViewGalleryClick: () => void;
}

export function AboutSection({
  language,
  onViewGalleryClick,
}: AboutSectionProps) {
  const [imgError, setImgError] = useState(false);

  const labels = {
    eyebrow: { en: 'About Us', hi: 'हमारे बारे में', mr: 'आमच्याबद्दल' },
    body: {
      en: `At ${CLINIC_INFO.brandShort}, we provide trusted ${CLINIC_INFO.systemOfMedicine.en.toLowerCase()}, transparent trilingual rates, and attentive care in Pune.`,
      hi: `${CLINIC_INFO.brandShort} में हम विश्वसनीय आधुनिक चिकित्सा, पारदर्शी त्रिभाषी दरें और संवेदनशील देखभाल प्रदान करते हैं।`,
      mr: `${CLINIC_INFO.brandShort} मध्ये आम्ही विश्वासार्ह आधुनिक वैद्यकीय सेवा, पारदर्शक त्रिभाषिक दर व आपुलकीची सेवा देतो.`,
    },
    viewGallery: {
      en: 'View All Photos',
      hi: 'सभी फ़ोटो देखें',
      mr: 'सर्व फोटो पहा',
    },
  };

  return (
    <section id="about" className="py-14 sm:py-20 lg:py-[92px] bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px] grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
        <div className="lg:col-span-6 rounded-[22px] sm:rounded-[30px] overflow-hidden border border-[#E5ECFD] bg-[#F5F7FC] aspect-[16/10]">
          {!imgError ? (
            <img
              src={HERO_CLINIC_IMAGE}
              alt="Aayush Integrated Clinic & Diagnostics sunlit reception wing in Pune"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8 text-center text-sm text-[#4B5563]">
              {CLINIC_INFO.systemOfMedicine[language]}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 space-y-4 sm:space-y-5 lg:pl-2">
          <p className="text-sm font-semibold text-[#0145F0]">
            {labels.eyebrow[language]}
          </p>
          <h2 className="text-[28px] sm:text-[38px] font-bold text-[#011139] tracking-tight leading-[1.15]">
            {UI_COPY.sections.aboutTitle[language]}
          </h2>
          <p className="text-[15px] sm:text-base text-[#4B5563] leading-relaxed max-w-[560px]">
            {labels.body[language]}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onViewGalleryClick}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#E8EEFF] hover:bg-[#0145F0] text-[#0145F0] hover:text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Images className="w-4 h-4" />
              <span>{labels.viewGallery[language]}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
