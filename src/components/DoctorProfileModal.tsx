import { Award, Calendar, Clock, GraduationCap, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DoctorProfile, LanguageCode } from '../types/clinic';

interface DoctorProfileModalProps {
  doctor: DoctorProfile | null;
  language: LanguageCode;
  onClose: () => void;
  onBookDoctor: (doctorId: string) => void;
}

export function DoctorProfileModal({
  doctor,
  language,
  onClose,
  onBookDoctor,
}: DoctorProfileModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [doctor?.id]);

  useEffect(() => {
    if (!doctor) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [doctor, onClose]);

  if (!doctor) return null;

  const labels = {
    exp: { en: 'Experience', hi: 'अनुभव', mr: 'अनुभव' },
    opdFee: { en: 'First Visit Fee', hi: 'प्रथम परामर्श', mr: 'प्रथम सल्ला' },
    followFee: { en: '7-Day Follow-up', hi: 'फॉलो-अप शुल्क', mr: 'फॉलो-अप शुल्क' },
    about: { en: 'Clinical Focus', hi: 'विशेषज्ञता', mr: 'वैद्यकीय कार्य' },
    education: { en: 'Qualifications & Training', hi: 'शैक्षणिक योग्यता', mr: 'शैक्षणिक पात्रता' },
    council: { en: 'Medical Council Registration', hi: 'पंजीकरण विवरण', mr: 'नोंदणी तपशील' },
    timings: { en: 'OPD Schedule', hi: 'ओपीडी समय', mr: 'ओपीडी वेळ' },
    bookBtn: { en: 'Book Appointment', hi: 'अपॉइंटमेंट बुक करें', mr: 'अपॉइंटमेंट घ्या' },
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#011139]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doctor-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl border border-[#E5ECFD] max-w-xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#E5ECFD] flex items-start justify-between gap-4 shrink-0 bg-white">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#F5F7FC] border border-[#E5ECFD] shrink-0">
              {!imgError ? (
                <img
                  src={doctor.photoUrl}
                  alt={doctor.photoAlt}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: doctor.photoPosition || 'center 20%' }}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#011139] font-bold">
                  DR
                </div>
              )}
            </div>
            <div>
              <h3
                id="doctor-modal-title"
                className="text-lg sm:text-xl font-bold text-[#011139]"
              >
                {doctor.name[language]}
              </h3>
              <p className="text-sm font-semibold text-[#0145F0] mt-0.5">
                {doctor.role[language]}
              </p>
              <p className="text-xs text-[#4B5563] mt-1">{doctor.qualification}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close doctor profile"
            className="p-2 rounded-full text-[#4B5563] hover:bg-[#F5F7FC] hover:text-[#011139] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-4 sm:px-6 sm:py-5 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#F5F7FC] border border-[#E5ECFD] p-3.5 text-center">
              <p className="font-mono tabular-nums text-lg font-bold text-[#011139]">
                {doctor.experienceYears} yrs
              </p>
              <p className="text-xs text-[#4B5563] mt-0.5">{labels.exp[language]}</p>
            </div>
            <div className="rounded-2xl bg-[#F5F7FC] border border-[#E5ECFD] p-3.5 text-center">
              <p className="font-mono tabular-nums text-lg font-bold text-[#011139]">
                ₹{doctor.consultationFee}
              </p>
              <p className="text-xs text-[#4B5563] mt-0.5">{labels.opdFee[language]}</p>
            </div>
            <div className="rounded-2xl bg-[#F5F7FC] border border-[#E5ECFD] p-3.5 text-center">
              <p className="font-mono tabular-nums text-lg font-bold text-[#011139]">
                ₹{doctor.followUpFee}
              </p>
              <p className="text-xs text-[#4B5563] mt-0.5">{labels.followFee[language]}</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] flex items-center gap-1.5 mb-2">
              <Award className="w-4 h-4 text-[#0145F0]" />
              <span>{labels.about[language]}</span>
            </h4>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              {doctor.aboutLine[language]}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] flex items-center gap-1.5 mb-2">
              <GraduationCap className="w-4 h-4 text-[#0145F0]" />
              <span>{labels.education[language]}</span>
            </h4>
            <ul className="space-y-1.5 text-sm text-[#011139]">
              {doctor.education.map((deg) => (
                <li key={deg} className="flex items-start gap-2">
                  <span className="text-[#0145F0] font-bold">·</span>
                  <span>{deg}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#E8EEFF]/70 border border-[#CCD0FF] p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0145F0]">
              <ShieldCheck className="w-4 h-4" />
              <span>{labels.council[language]}</span>
            </div>
            <p className="font-mono text-sm font-bold text-[#011139]">
              {doctor.registrationNumber}
            </p>
            <p className="text-xs text-[#4B5563]">{doctor.councilName[language]}</p>
          </div>

          <div className="flex items-start gap-2.5 text-sm text-[#011139]">
            <Clock className="w-4 h-4 text-[#0145F0] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
                {labels.timings[language]}
              </p>
              <p className="mt-0.5">{doctor.timings[language]}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onBookDoctor(doctor.id);
            }}
            className="w-full h-12 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>{labels.bookBtn[language]}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
