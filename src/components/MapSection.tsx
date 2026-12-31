import { Clock, ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface MapSectionProps {
  language: LanguageCode;
}

export function MapSection({ language }: MapSectionProps) {
  const copy = {
    eyebrow: { en: 'Find Us', hi: 'हमारा पता', mr: 'आमचा पत्ता' },
    title: { en: 'Clinic Location', hi: 'क्लिनिक लोकेशन', mr: 'क्लिनिक लोकेशन' },
    directions: {
      en: 'Open Directions',
      hi: 'दिशा देखें',
      mr: 'दिशा पहा',
    },
  };

  // Sample FC Road, Shivajinagar, Pune location embedded via OpenStreetMap (no API key required)
  const osmEmbedUrl =
    'https://www.openstreetmap.org/export/embed.html?bbox=73.8340%2C18.5160%2C73.8490%2C18.5250&layer=mapnik&marker=18.5204%2C73.8415';
  const directionsUrl =
    'https://www.openstreetmap.org/?mlat=18.5204&mlon=73.8415#map=16/18.5204/73.8415';

  return (
    <section
      id="location"
      className="py-8 sm:py-10 bg-[#F5F7FC] border-t border-[#E5ECFD]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="rounded-[22px] bg-white border border-[#E5ECFD] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch shadow-xs">
          <div className="md:col-span-5 p-5 sm:p-6 flex flex-col justify-center gap-3">
            <div>
              <p className="text-xs font-semibold text-[#0145F0]">
                {copy.eyebrow[language]}
              </p>
              <h2 className="text-[22px] sm:text-[26px] font-bold text-[#011139] tracking-tight leading-tight mt-0.5">
                {copy.title[language]}
              </h2>
            </div>

            <div className="space-y-2 text-[13px] text-[#4B5563]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0145F0] shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.addressLine[language]}</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#0145F0] shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.hours[language]}</span>
              </p>
            </div>

            <div className="pt-1">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <span>{copy.directions[language]}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-7 h-[200px] sm:h-[220px] md:h-auto md:min-h-[210px] bg-[#E8EEFF] border-t md:border-t-0 md:border-l border-[#E5ECFD]">
            <iframe
              title="Aayush Clinic Location Map"
              src={osmEmbedUrl}
              loading="lazy"
              className="w-full h-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
