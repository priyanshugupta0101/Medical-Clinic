import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  LANGUAGE_LABELS,
  RATE_ITEMS,
  UI_COPY,
} from '../data/clinicData';
import { LanguageCode, ServiceCategory } from '../types/clinic';

interface RateCardSectionProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'all',
  'opd',
  'pathology',
  'imaging',
  'daycare',
  'packages',
];

const PREVIEW_LIMIT = 5;

export function RateCardSection({
  language,
  onLanguageChange,
}: RateCardSectionProps) {
  const [category, setCategory] = useState<ServiceCategory>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [modalOpen]);

  const copy = {
    eyebrow: {
      en: 'Transparent Pricing',
      hi: 'पारदर्शी दर सूची',
      mr: 'पारदर्शक दरपत्रक',
    },
    subline: {
      en: 'All consultation and diagnostic rates published clearly in English, Hindi, and Marathi with itemized billing.',
      hi: 'सभी परामर्श और जाँच दरें अंग्रेज़ी, हिन्दी और मराठी में स्पष्ट रूप से प्रकाशित हैं।',
      mr: 'सर्व सल्ला आणि तपासणी दर इंग्रजी, हिंदी व मराठीत स्पष्टपणे प्रसिद्ध केले आहेत.',
    },
    viewAll: {
      en: 'View All Rate List',
      hi: 'पूरी दर सूची देखें',
      mr: 'संपूर्ण दरपत्रक पहा',
    },
    modalTitle: {
      en: 'Complete Rate List',
      hi: 'संपूर्ण दर सूची',
      mr: 'संपूर्ण दरपत्रक',
    },
    searchPlaceholder: {
      en: 'Search test, scan, or consultation...',
      hi: 'जाँच या परामर्श खोजें...',
      mr: 'चाचणी किंवा सल्ला शोधा...',
    },
    colCode: { en: 'Code', hi: 'कोड', mr: 'कोड' },
    colService: { en: 'Treatment / Test', hi: 'उपचार / जाँच', mr: 'उपचार / चाचणी' },
    colTime: { en: 'Report Time', hi: 'अवधि', mr: 'अहवाल वेळ' },
    colRate: { en: 'Rate (INR)', hi: 'दर (रुपये)', mr: 'दर (रुपये)' },
    empty: {
      en: 'No matching services found.',
      hi: 'कोई मिलान सेवा नहीं मिली।',
      mr: 'कोणतीही जुळणारी सेवा आढळली नाही.',
    },
    showingPrefix: {
      en: 'Showing',
      hi: 'प्रदर्शित',
      mr: 'दाखवत आहे',
    },
    ofLabel: { en: 'of', hi: 'में से', mr: 'पैकी' },
    servicesLabel: { en: 'services', hi: 'सेवाएं', mr: 'सेवा' },
  };

  const previewItems = useMemo(() => {
    const filtered = RATE_ITEMS.filter(
      (item) => category === 'all' || item.category === category
    );
    return filtered.slice(0, PREVIEW_LIMIT);
  }, [category]);

  const modalItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RATE_ITEMS.filter((item) => {
      const matchesCat = modalCategory === 'all' || item.category === modalCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.en.toLowerCase().includes(q) ||
        item.name.hi.toLowerCase().includes(q) ||
        item.name.mr.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
      );
    });
  }, [modalCategory, searchQuery]);

  const openFullModal = () => {
    setModalCategory(category);
    setSearchQuery('');
    setModalOpen(true);
  };

  return (
    <section id="rates" className="py-14 sm:py-20 lg:py-[96px] bg-[#F5F7FC]">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-[30px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-[580px] space-y-2.5 sm:space-y-3">
            <p className="text-sm font-semibold text-[#0145F0]">
              {copy.eyebrow[language]}
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-bold text-[#011139] tracking-tight leading-tight">
              {UI_COPY.sections.ratesTitle[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              {copy.subline[language]}
            </p>
          </div>

          <div
            role="group"
            aria-label="Select rate list language"
            className="inline-flex self-start md:self-auto rounded-full border border-[#DDE6FA] bg-white p-1 shadow-xs"
          >
            {(['en', 'hi', 'mr'] as LanguageCode[]).map((lang) => {
              const active = language === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  aria-pressed={active}
                  className={`px-4 sm:px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0145F0] text-white shadow-xs'
                      : 'text-[#4B5563] hover:text-[#011139]'
                  }`}
                >
                  {LANGUAGE_LABELS[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#011139] text-white'
                    : 'bg-white border border-[#E5ECFD] text-[#4B5563] hover:text-[#011139] hover:border-[#CCD0FF]'
                }`}
              >
                {CATEGORY_LABELS[cat][language]}
              </button>
            );
          })}
        </div>

        <div className="rounded-[24px] border border-[#E2EAFA] bg-white overflow-hidden shadow-xs">
          <div className="hidden sm:grid sm:grid-cols-12 gap-4 px-7 py-4 bg-[#EEF3FE] border-b border-[#E2EAFA] text-xs font-semibold uppercase tracking-wider text-[#011139]">
            <div className="col-span-2">{copy.colCode[language]}</div>
            <div className="col-span-6">{copy.colService[language]}</div>
            <div className="col-span-2">{copy.colTime[language]}</div>
            <div className="col-span-2 text-right">{copy.colRate[language]}</div>
          </div>

          <ul className="divide-y divide-[#EDF1FA]">
            {previewItems.map((item) => (
              <li
                key={item.id}
                className="px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 sm:grid sm:grid-cols-12 hover:bg-[#F8FAFF] transition-colors"
              >
                <div className="min-w-0 sm:contents">
                  <div className="hidden sm:block sm:col-span-2 font-mono text-xs font-semibold text-[#0145F0]">
                    {item.code}
                  </div>
                  <div className="sm:col-span-6 text-[15px] sm:text-base font-semibold text-[#011139] leading-snug">
                    {item.name[language]}
                  </div>
                  <div className="flex items-center gap-2 mt-1 sm:mt-0 sm:col-span-2 text-xs sm:text-sm text-[#4B5563]">
                    <span className="sm:hidden font-mono text-[11px] font-semibold text-[#0145F0]">
                      {item.code}
                    </span>
                    <span className="sm:hidden text-[#CCD0FF]" aria-hidden="true">
                      ·
                    </span>
                    <span>{item.turnaround[language]}</span>
                  </div>
                </div>
                <div className="shrink-0 sm:col-span-2 sm:text-right">
                  <span className="inline-block font-mono tabular-nums text-base sm:text-lg font-bold text-[#011139]">
                    ₹{item.rateInr.toLocaleString('en-IN')}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="px-5 sm:px-7 py-4 bg-[#F8FAFF] border-t border-[#E2EAFA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-[#4B5563]">
              {copy.showingPrefix[language]}{' '}
              <span className="font-mono font-semibold text-[#011139]">
                {previewItems.length}
              </span>{' '}
              {copy.ofLabel[language]}{' '}
              <span className="font-mono font-semibold text-[#011139]">
                {RATE_ITEMS.length}
              </span>{' '}
              {copy.servicesLabel[language]}
            </p>

            <button
              type="button"
              onClick={openFullModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {copy.viewAll[language]} ({RATE_ITEMS.length})
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#011139]/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-rates-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-[24px] sm:rounded-[28px] border border-[#E2EAFA] w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 sm:px-7 py-5 border-b border-[#E5ECFD] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0 bg-white">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3
                    id="all-rates-modal-title"
                    className="text-xl sm:text-2xl font-bold text-[#011139]"
                  >
                    {copy.modalTitle[language]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] mt-0.5">
                    {RATE_ITEMS.length} {copy.servicesLabel[language]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close rate list"
                  className="sm:hidden p-2 rounded-full text-[#4B5563] hover:bg-[#F5F7FC] hover:text-[#011139] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <div
                  role="group"
                  aria-label="Select full rate list language"
                  className="inline-flex rounded-full border border-[#DDE6FA] bg-[#F5F7FC] p-1"
                >
                  {(['en', 'hi', 'mr'] as LanguageCode[]).map((lang) => {
                    const active = language === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => onLanguageChange(lang)}
                        aria-pressed={active}
                        className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#0145F0] text-white'
                            : 'text-[#4B5563] hover:text-[#011139]'
                        }`}
                      >
                        {LANGUAGE_LABELS[lang]}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close rate list"
                  className="hidden sm:inline-flex p-2.5 rounded-full text-[#4B5563] hover:bg-[#F5F7FC] hover:text-[#011139] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="px-5 sm:px-7 py-4 bg-[#F5F7FC] border-b border-[#E5ECFD] space-y-3 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-[#4B5563] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={copy.searchPlaceholder[language]}
                  className="w-full h-11 pl-10 pr-4 rounded-full border border-[#DCE5F9] bg-white text-sm text-[#011139] placeholder:text-[#4B5563]/70 focus:outline-none focus:border-[#0145F0] focus:ring-2 focus:ring-[#0145F0]/15"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar sm:flex-wrap">
                {CATEGORIES.map((cat) => {
                  const active = modalCategory === cat;
                  const count =
                    cat === 'all'
                      ? RATE_ITEMS.length
                      : RATE_ITEMS.filter((i) => i.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setModalCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#011139] text-white'
                          : 'bg-white border border-[#E5ECFD] text-[#4B5563] hover:text-[#011139]'
                      }`}
                    >
                      {CATEGORY_LABELS[cat][language]}{' '}
                      <span className="opacity-70 font-mono text-[11px]">
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="hidden sm:grid sm:grid-cols-12 gap-4 px-7 py-3.5 bg-[#EEF3FE]/70 border-b border-[#E5ECFD] text-xs font-semibold uppercase tracking-wider text-[#011139] sticky top-0">
                <div className="col-span-2">{copy.colCode[language]}</div>
                <div className="col-span-6">{copy.colService[language]}</div>
                <div className="col-span-2">{copy.colTime[language]}</div>
                <div className="col-span-2 text-right">{copy.colRate[language]}</div>
              </div>

              {modalItems.length === 0 ? (
                <div className="px-6 py-16 text-center text-sm text-[#4B5563]">
                  {copy.empty[language]}
                </div>
              ) : (
                <ul className="divide-y divide-[#EDF1FA]">
                  {modalItems.map((item) => (
                    <li
                      key={item.id}
                      className="px-5 sm:px-7 py-4 flex items-center justify-between gap-4 sm:grid sm:grid-cols-12 hover:bg-[#F8FAFF] transition-colors"
                    >
                      <div className="min-w-0 sm:contents">
                        <div className="hidden sm:block sm:col-span-2 font-mono text-xs font-semibold text-[#0145F0]">
                          {item.code}
                        </div>
                        <div className="sm:col-span-6 text-[15px] sm:text-base font-semibold text-[#011139] leading-snug">
                          {item.name[language]}
                        </div>
                        <div className="flex items-center gap-2 mt-1 sm:mt-0 sm:col-span-2 text-xs sm:text-sm text-[#4B5563]">
                          <span className="sm:hidden font-mono text-[11px] font-semibold text-[#0145F0]">
                            {item.code}
                          </span>
                          <span
                            className="sm:hidden text-[#CCD0FF]"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                          <span>{item.turnaround[language]}</span>
                        </div>
                      </div>
                      <div className="shrink-0 sm:col-span-2 sm:text-right font-mono tabular-nums text-base font-bold text-[#011139]">
                        ₹{item.rateInr.toLocaleString('en-IN')}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
