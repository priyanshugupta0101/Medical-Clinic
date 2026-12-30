import { Star } from 'lucide-react';
import { PATIENT_REVIEWS, UI_COPY } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface ReviewsSectionProps {
  language: LanguageCode;
}

const DARK_REVIEW_THEMES = [
  {
    surface: 'bg-[#0B1736] border-[#244085]',
    avatar: 'bg-[#1D4ED8] text-white',
    service: 'text-[#7AAEFF]',
    divider: 'border-white/10',
  },
  {
    surface: 'bg-[#082429] border-[#185963]',
    avatar: 'bg-[#0D9488] text-white',
    service: 'text-[#5EEAD4]',
    divider: 'border-white/10',
  },
  {
    surface: 'bg-[#281A10] border-[#613E1E]',
    avatar: 'bg-[#D97706] text-white',
    service: 'text-[#FCD34D]',
    divider: 'border-white/10',
  },
  {
    surface: 'bg-[#1D1235] border-[#493080]',
    avatar: 'bg-[#7C3AED] text-white',
    service: 'text-[#C4B5FD]',
    divider: 'border-white/10',
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ReviewsSection({ language }: ReviewsSectionProps) {
  const copy = {
    eyebrow: {
      en: 'Patient Stories',
      hi: 'रोगियों की कहानियाँ',
      mr: 'रुग्णांचे अनुभव',
    },
    subline: {
      en: 'Real patient experiences with transparent pricing and attentive care.',
      hi: 'पारदर्शी शुल्क और संवेदनशील देखभाल के वास्तविक अनुभव।',
      mr: 'पारदर्शक दर आणि आपुलकीच्या सेवेचे रुग्णांचे अनुभव.',
    },
  };

  // Duplicate list once for seamless continuous marquee looping
  const marqueeItems = [...PATIENT_REVIEWS, ...PATIENT_REVIEWS];

  return (
    <section className="py-14 sm:py-20 lg:py-[92px] bg-[#F5F7FC] overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px] mb-9 sm:mb-12">
        <div className="max-w-[640px] space-y-2.5 sm:space-y-3">
          <p className="text-sm font-semibold text-[#0145F0]">
            {copy.eyebrow[language]}
          </p>
          <h2 className="text-[28px] sm:text-[36px] font-bold text-[#011139] tracking-tight leading-tight">
            {UI_COPY.sections.reviewsTitle[language]}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
            {copy.subline[language]}
          </p>
        </div>
      </div>

      <div className="reviews-marquee-wrap marquee-fade-mask overflow-hidden py-3">
        <div className="reviews-marquee-track gap-5 sm:gap-6 pr-5 sm:pr-6">
          {marqueeItems.map((review, idx) => {
            const theme =
              DARK_REVIEW_THEMES[
                (idx % PATIENT_REVIEWS.length) % DARK_REVIEW_THEMES.length
              ];
            const isDuplicate = idx >= PATIENT_REVIEWS.length;

            return (
              <article
                key={`${review.id}-${idx}`}
                aria-hidden={isDuplicate ? true : undefined}
                className={`shrink-0 w-[82vw] max-w-[340px] sm:w-[370px] rounded-[24px] border p-6 sm:p-7 flex flex-col justify-between min-h-[240px] shadow-[0_18px_40px_-18px_rgba(1,17,57,0.45)] ${theme.surface}`}
              >
                <div>
                  <div
                    className="flex items-center gap-1 mb-5"
                    aria-label="5 out of 5 stars"
                  >
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                      />
                    ))}
                  </div>

                  <p className="text-[15px] sm:text-base text-slate-100 leading-relaxed font-medium">
                    “{review.quote[language]}”
                  </p>
                </div>

                <div
                  className={`mt-7 pt-4 border-t flex items-center gap-3.5 ${theme.divider}`}
                >
                  <div
                    aria-hidden="true"
                    className={`w-10 h-10 rounded-full inline-flex items-center justify-center text-xs font-bold shrink-0 ${theme.avatar}`}
                  >
                    {getInitials(review.patientName)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold text-white truncate">
                      {review.patientName}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5 truncate">
                      <span className={`font-semibold ${theme.service}`}>
                        {review.service[language]}
                      </span>{' '}
                      · {review.location}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
