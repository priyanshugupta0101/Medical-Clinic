import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { CLINIC_INFO, UI_COPY } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface HeaderProps {
  language: LanguageCode;
  onBookClick: () => void;
}

export function Header({ language, onBookClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const galleryLabel = { en: 'Gallery', hi: 'गैलरी', mr: 'गॅलरी' };

  const navItems = [
    { href: '#services', label: UI_COPY.nav.services[language] },
    { href: '#rates', label: UI_COPY.nav.rates[language] },
    { href: '#doctors', label: UI_COPY.nav.doctors[language] },
    { href: '#about', label: UI_COPY.nav.about[language] },
    { href: '#gallery', label: galleryLabel[language] },
    { href: '#faq', label: UI_COPY.nav.faq[language] },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-black/5">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px] h-16 sm:h-20 flex items-center justify-between gap-8">
        <a
          href="#"
          className="flex items-center gap-2.5 text-[#011139] font-bold text-xl tracking-tight whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-xl bg-[#0145F0] text-white inline-flex items-center justify-center text-lg font-extrabold"
          >
            +
          </span>
          <span>{CLINIC_INFO.brandShort}</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#011139]">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 hover:text-[#0145F0] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center h-11 px-6 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {UI_COPY.nav.book[language]}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-[#011139] hover:bg-[#F5F7FC] cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5ECFD] bg-white px-5 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-sm font-medium text-[#011139] hover:bg-[#F5F7FC] hover:text-[#0145F0]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="w-full mt-2 h-11 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-sm font-semibold cursor-pointer"
          >
            {UI_COPY.nav.book[language]}
          </button>
        </div>
      )}
    </header>
  );
}
