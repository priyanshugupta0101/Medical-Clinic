import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CLINIC_INFO, UI_COPY } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface HeaderProps {
  language: LanguageCode;
  onBookClick: () => void;
}

export function Header({ language, onBookClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuWrapRef = useRef<HTMLDivElement>(null);

  const galleryLabel = { en: 'Gallery', hi: 'गैलरी', mr: 'गॅलरी' };

  const navItems = [
    { href: '#services', label: UI_COPY.nav.services[language] },
    { href: '#rates', label: UI_COPY.nav.rates[language] },
    { href: '#doctors', label: UI_COPY.nav.doctors[language] },
    { href: '#about', label: UI_COPY.nav.about[language] },
    { href: '#gallery', label: galleryLabel[language] },
    { href: '#faq', label: UI_COPY.nav.faq[language] },
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        menuWrapRef.current &&
        !menuWrapRef.current.contains(e.target as Node)
      ) {
        setMobileOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [mobileOpen]);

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

        <div ref={menuWrapRef} className="relative flex items-center gap-3 shrink-0">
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
            className={`md:hidden w-10 h-10 rounded-2xl inline-flex items-center justify-center transition-all cursor-pointer ${
              mobileOpen
                ? 'bg-[#0145F0] text-white shadow-[0_8px_20px_-6px_rgba(1,69,240,0.55)]'
                : 'text-[#011139] bg-[#F5F7FC] hover:bg-[#E8EEFF] border border-[#E5ECFD]'
            }`}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Compact floating 3D curved menu box */}
          <div
            style={{ perspective: '900px' }}
            className={`md:hidden fixed sm:absolute right-4 sm:right-0 top-[68px] sm:top-[calc(100%+12px)] z-50 w-[224px] origin-top-right transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              mobileOpen
                ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 scale-90 -translate-y-2 pointer-events-none'
            }`}
          >
            <div
              style={{
                transform: mobileOpen
                  ? 'rotateX(0deg) translateZ(0)'
                  : 'rotateX(-12deg) translateZ(0)',
                transformOrigin: 'top center',
              }}
              className="rounded-[24px] bg-white/98 backdrop-blur-xl border border-[#CCD0FF]/80 p-2.5 shadow-[0_24px_48px_-12px_rgba(1,17,57,0.28),0_10px_22px_-8px_rgba(1,69,240,0.18),inset_0_1px_1px_rgba(255,255,255,1)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <nav className="space-y-0.5" aria-label="Mobile menu">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3.5 py-2 rounded-[14px] text-[13.5px] font-medium text-[#011139] hover:bg-[#EEF3FF] hover:text-[#0145F0] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-2 pt-2 border-t border-[#E5ECFD]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookClick();
                  }}
                  className="w-full h-9 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-xs font-semibold whitespace-nowrap shadow-[0_6px_16px_-4px_rgba(1,69,240,0.5)] transition-colors cursor-pointer"
                >
                  {UI_COPY.nav.book[language]}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
