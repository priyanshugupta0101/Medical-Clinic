import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, UI_COPY } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface FaqSectionProps {
  language: LanguageCode;
}

export function FaqSection({ language }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  const copy = {
    eyebrow: { en: 'Faq', hi: 'प्रश्नोत्तर', mr: 'प्रश्नोत्तरे' },
  };

  return (
    <section id="faq" className="py-14 sm:py-20 lg:py-[100px] bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="text-center max-w-[700px] mx-auto mb-9 sm:mb-[50px] space-y-3">
          <p className="text-sm font-semibold text-[#0145F0]">
            {copy.eyebrow[language]}
          </p>
          <h2 className="text-[28px] sm:text-[36px] font-bold text-[#011139] tracking-tight leading-tight">
            {UI_COPY.sections.faqTitle[language]}
          </h2>
        </div>

        <div className="max-w-[880px] mx-auto space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-[18px] border transition-colors ${
                  isOpen
                    ? 'bg-[#F5F7FC] border-[#0145F0]/40'
                    : 'bg-[#F5F7FC] border-[#E5ECFD]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-[15px] sm:text-lg font-semibold text-[#011139]">
                    {item.question[language]}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#0145F0] text-white'
                        : 'bg-white text-[#011139] border border-[#E5ECFD]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                    {item.answer[language]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
