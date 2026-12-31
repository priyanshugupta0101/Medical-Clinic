import {
  ArrowUpRight,
  Globe,
  Instagram,
  Mail,
  Phone,
  Star,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface SocialLinksSectionProps {
  language: LanguageCode;
}

export function SocialLinksSection({ language }: SocialLinksSectionProps) {
  const copy = {
    eyebrow: {
      en: 'Connect With Us',
      hi: 'हमसे जुड़ें',
      mr: 'आमच्याशी संपर्क साधा',
    },
    title: {
      en: 'Social & Direct Contact',
      hi: 'सोशल और सीधा संपर्क',
      mr: 'सोशल व थेट संपर्क',
    },
    instagramLabel: { en: 'Instagram', hi: 'इंस्टाग्राम', mr: 'इंस्टाग्राम' },
    googleLabel: {
      en: 'Google Profile',
      hi: 'गूगल प्रोफ़ाइल',
      mr: 'गुगल प्रोफाइल',
    },
    googleValue: {
      en: 'View clinic profile',
      hi: 'क्लिनिक प्रोफ़ाइल देखें',
      mr: 'क्लिनिक माहिती पहा',
    },
    reviewLabel: {
      en: 'Google Review',
      hi: 'गूगल समीक्षा',
      mr: 'गुगल रिव्ह्यू',
    },
    reviewValue: {
      en: 'Share your feedback',
      hi: 'अपना अनुभव साझा करें',
      mr: 'तुमचा अनुभव नोंदवा',
    },
    emailLabel: { en: 'Email', hi: 'ईमेल', mr: 'ईमेल' },
    phoneLabel: { en: 'Call Us', hi: 'फ़ोन करें', mr: 'कॉल करा' },
  };

  const links = [
    {
      id: 'instagram',
      label: copy.instagramLabel[language],
      value: CLINIC_INFO.instagramHandle,
      href: CLINIC_INFO.instagramUrl,
      external: true,
      icon: Instagram,
      cardClass:
        'bg-[#FDF2F8] border-[#FBCFE8] hover:border-[#DB2777]/60 text-[#011139]',
      iconClass: 'bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white',
    },
    {
      id: 'google-profile',
      label: copy.googleLabel[language],
      value: copy.googleValue[language],
      href: CLINIC_INFO.googleProfileUrl,
      external: true,
      icon: Globe,
      cardClass:
        'bg-[#EEF4FF] border-[#C7DCFF] hover:border-[#0145F0]/60 text-[#011139]',
      iconClass: 'bg-[#0145F0] text-white',
    },
    {
      id: 'google-review',
      label: copy.reviewLabel[language],
      value: copy.reviewValue[language],
      href: CLINIC_INFO.googleReviewUrl,
      external: true,
      icon: Star,
      cardClass:
        'bg-[#FFFBEB] border-[#FDE68A] hover:border-[#D97706]/60 text-[#011139]',
      iconClass: 'bg-[#F59E0B] text-white',
    },
    {
      id: 'email',
      label: copy.emailLabel[language],
      value: CLINIC_INFO.email,
      href: `mailto:${CLINIC_INFO.email}`,
      external: false,
      icon: Mail,
      cardClass:
        'bg-[#F3F0FF] border-[#DDD6FE] hover:border-[#6D28D9]/60 text-[#011139]',
      iconClass: 'bg-[#6D28D9] text-white',
    },
    {
      id: 'phone',
      label: copy.phoneLabel[language],
      value: CLINIC_INFO.phone,
      href: `tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`,
      external: false,
      icon: Phone,
      cardClass:
        'bg-[#ECFDF5] border-[#A7F3D0] hover:border-[#059669]/60 text-[#011139]',
      iconClass: 'bg-[#059669] text-white',
    },
  ];

  return (
    <section
      id="connect"
      className="py-10 sm:py-14 bg-white border-t border-[#E5ECFD]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-7">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#0145F0]">
              {copy.eyebrow[language]}
            </p>
            <h2 className="text-[24px] sm:text-[30px] font-bold text-[#011139] tracking-tight leading-tight mt-1">
              {copy.title[language]}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-3.5">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={`group rounded-[18px] border p-4 flex items-center gap-3.5 transition-all hover:-translate-y-0.5 hover:shadow-sm ${item.cardClass}`}
              >
                <span
                  className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 ${item.iconClass}`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[13px] font-bold text-[#011139] truncate">
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#011139]/45 group-hover:text-[#011139] shrink-0 transition-colors" />
                  </div>
                  <p className="text-[12px] text-[#4B5563] mt-0.5 truncate tabular-nums">
                    {item.value}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
