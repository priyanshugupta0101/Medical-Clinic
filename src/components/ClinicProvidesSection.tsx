import { Clock, FlaskConical, Stethoscope } from 'lucide-react';
import { LanguageCode } from '../types/clinic';

interface ClinicProvidesSectionProps {
  language: LanguageCode;
}

const HIGHLIGHTS = [
  {
    id: 'prov-opd',
    icon: Stethoscope,
    title: {
      en: 'OPD & Specialists',
      hi: 'ओपीडी व विशेषज्ञ',
      mr: 'ओपीडी व तज्ज्ञ डॉक्टर',
    },
    text: {
      en: '3 doctors · 3,000+ patients cared for',
      hi: '3 डॉक्टर · 3,000+ संतुष्ट रोगी',
      mr: '३ डॉक्टर · ३,०००+ रुग्ण सेवा',
    },
  },
  {
    id: 'prov-lab',
    icon: FlaskConical,
    title: {
      en: 'In-House Lab',
      hi: 'इन-हाउस लैब',
      mr: 'इन-हाऊस लॅब',
    },
    text: {
      en: 'Blood tests, ECG & same-day reports',
      hi: 'रक्त जाँच, ईसीजी व उसी दिन रिपोर्ट',
      mr: 'रक्त तपासणी, ईसीजी व त्याच दिवशी अहवाल',
    },
  },
  {
    id: 'prov-emergency',
    icon: Clock,
    title: {
      en: '24/7 Emergency',
      hi: '24×7 आपातकालीन',
      mr: '२४×७ तात्काळ सेवा',
    },
    text: {
      en: 'Round-the-clock urgent stabilization',
      hi: 'हर समय तत्काल प्राथमिक उपचार',
      mr: 'दिवसरात्र तात्काळ वैद्यकीय मदत',
    },
  },
];

export function ClinicProvidesSection({
  language,
}: ClinicProvidesSectionProps) {
  const heading = {
    en: 'What We Provide',
    hi: 'क्लिनिक की मुख्य सुविधाएं',
    mr: 'क्लिनिकच्या मुख्य सुविधा',
  };

  return (
    <section className="pt-4 pb-12 sm:pt-6 sm:pb-16 bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="rounded-[24px] bg-[#011139] p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9BB7FF] mb-4 sm:mb-5">
            {heading[language]}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="rounded-[16px] bg-white/[0.06] border border-white/10 p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#0145F0] text-white inline-flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {item.title[language]}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-300 mt-0.5 leading-snug">
                      {item.text[language]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
