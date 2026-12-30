import { MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, CLINIC_SERVICES, UI_COPY } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface ClinicFooterProps {
  language: LanguageCode;
}

export function ClinicFooter({ language }: ClinicFooterProps) {
  const labels = {
    summary: {
      en: 'Compassionate healthcare, trusted specialists, and transparent trilingual pricing for every stage of life.',
      hi: 'जीवन के हर चरण के लिए संवेदनशील देखभाल, विश्वसनीय विशेषज्ञ और पारदर्शी त्रिभाषी दरें।',
      mr: 'जीवनाच्या प्रत्येक टप्प्यासाठी संवेदनशील सेवा, विश्वासार्ह तज्ज्ञ आणि पारदर्शक त्रिभाषिक दरपत्रक.',
    },
    linksCol: { en: 'Links', hi: 'लिंक्स', mr: 'दुवे' },
    servicesCol: { en: 'Our Services', hi: 'हमारी सेवाएं', mr: 'आमच्या सेवा' },
    contactCol: { en: 'Contact', hi: 'संपर्क', mr: 'संपर्क' },
    directions: { en: 'Directions', hi: 'दिशा', mr: 'दिशा' },
    call: { en: 'Call Clinic', hi: 'कॉल करें', mr: 'कॉल करा' },
  };

  return (
    <footer className="bg-[#011139] text-slate-300 border-t border-white/10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px] py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2.5 text-white font-bold text-lg">
            <span
              aria-hidden="true"
              className="w-8 h-8 rounded-lg bg-[#0145F0] text-white inline-flex items-center justify-center text-base font-extrabold"
            >
              +
            </span>
            <span>{CLINIC_INFO.brandShort}</span>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {labels.summary[language]}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(
                CLINIC_INFO.addressLine.en
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-xs font-semibold transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{labels.directions[language]}</span>
            </a>

            <a
              href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white hover:bg-[#E8EEFF] text-[#011139] text-xs font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{labels.call[language]}</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-2 space-y-3">
          <h3 className="text-sm font-bold text-white">
            {labels.linksCol[language]}
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li>
              <a href="#services" className="hover:text-white transition-colors">
                {UI_COPY.nav.services[language]}
              </a>
            </li>
            <li>
              <a href="#rates" className="hover:text-white transition-colors">
                {UI_COPY.nav.rates[language]}
              </a>
            </li>
            <li>
              <a href="#doctors" className="hover:text-white transition-colors">
                {UI_COPY.nav.doctors[language]}
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white transition-colors">
                {UI_COPY.nav.about[language]}
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-white transition-colors">
                {language === 'hi' ? 'गैलरी' : language === 'mr' ? 'गॅलरी' : 'Gallery'}
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-white transition-colors">
                {UI_COPY.nav.faq[language]}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="text-sm font-bold text-white">
            {labels.servicesCol[language]}
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {CLINIC_SERVICES.map((srv) => (
              <li key={srv.id}>
                <a href="#rates" className="hover:text-white transition-colors">
                  {srv.title[language]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="text-sm font-bold text-white">
            {labels.contactCol[language]}
          </h3>

          <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
            <p className="font-mono text-white">{CLINIC_INFO.phone}</p>
            <p>{CLINIC_INFO.email}</p>
            <p>{CLINIC_INFO.addressLine[language]}</p>
            <p className="font-mono text-[#CCD0FF]">
              Reg. {CLINIC_INFO.mceaReg}
            </p>
            <p>
              24×7 Emergency:{' '}
              <span className="font-mono text-white">
                {CLINIC_INFO.emergencyPhone}
              </span>
            </p>
            <p>Grievance: {CLINIC_INFO.grievanceOfficer}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>Copyright © 2026 {CLINIC_INFO.name.en}. All rights reserved.</span>
          <span>{CLINIC_INFO.supervisingAuthority}</span>
        </div>
      </div>
    </footer>
  );
}
