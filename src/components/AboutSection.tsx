import { useState } from 'react';
import {
  CLINIC_INFO,
  HERO_CLINIC_IMAGE,
  TRUST_METRICS,
  UI_COPY,
} from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface AboutSectionProps {
  language: LanguageCode;
}

export function AboutSection({ language }: AboutSectionProps) {
  const [imgError, setImgError] = useState(false);

  const labels = {
    eyebrow: { en: 'About Us', hi: 'हमारे बारे में', mr: 'आमच्याबद्दल' },
    body: {
      en: `At ${CLINIC_INFO.brandShort}, we deliver expert ${CLINIC_INFO.systemOfMedicine.en.toLowerCase()} with automated in-house pathology, published trilingual tariffs, and compassionate patient care in Pune.`,
      hi: `${CLINIC_INFO.brandShort} में हम आधुनिक चिकित्सा और इन-हाउस पैथोलॉजी के साथ पारदर्शी त्रिभाषी दरें और संवेदनशील देखभाल प्रदान करते हैं।`,
      mr: `${CLINIC_INFO.brandShort} मध्ये आम्ही आधुनिक वैद्यकीय सेवा, इन-हाऊस पॅथॉलॉजी व पारदर्शक त्रिभाषिक दरांसह संवेदनशील उपचार देतो.`,
    },
  };

  return (
    <section id="about" className="py-14 sm:py-20 lg:py-[100px] bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px] grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 rounded-[22px] sm:rounded-[30px] overflow-hidden border border-[#E5ECFD] bg-[#F5F7FC] aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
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

        <div className="lg:col-span-6 flex flex-col justify-center gap-6 sm:gap-7 lg:pl-4">
          <div className="space-y-3 sm:space-y-4 max-w-[640px]">
            <p className="text-sm font-semibold text-[#0145F0]">
              {labels.eyebrow[language]}
            </p>
            <h2 className="text-[28px] sm:text-[40px] font-bold text-[#011139] tracking-tight leading-[1.15]">
              {UI_COPY.sections.aboutTitle[language]}
            </h2>
            <p className="text-[15px] sm:text-base text-[#4B5563] leading-relaxed">
              {labels.body[language]}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-5">
            {TRUST_METRICS.map((item) => (
              <div
                key={item.value}
                className="rounded-[16px] sm:rounded-[20px] bg-[#F5F7FC] border border-[#E5ECFD] p-3.5 sm:p-5"
              >
                <p className="text-xl sm:text-[32px] font-bold text-[#011139] font-mono tabular-nums leading-tight whitespace-nowrap">
                  {item.value}
                </p>
                <p className="text-[11px] sm:text-sm text-[#4B5563] mt-1 font-medium leading-snug">
                  {item.label[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
