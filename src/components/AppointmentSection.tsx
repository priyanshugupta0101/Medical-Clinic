import {
  CalendarCheck2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Phone,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { CLINIC_INFO, DOCTORS, UI_COPY } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface AppointmentSectionProps {
  language: LanguageCode;
  preselectedDoctorId?: string;
}

interface DayOption {
  iso: string;
  weekday: string;
  dayNum: string;
  monthLabel: string;
}

function getUpcomingDays(): DayOption[] {
  const days: DayOption[] = [];
  const d = new Date();
  while (days.length < 4) {
    if (d.getDay() !== 0) {
      days.push({
        iso: d.toISOString().slice(0, 10),
        weekday: d.toLocaleDateString('en-IN', { weekday: 'short' }),
        dayNum: String(d.getDate()),
        monthLabel: d.toLocaleDateString('en-IN', { month: 'short' }),
      });
    }
    d.setDate(d.getDate() + 1);
  }
  return days;
}

export function AppointmentSection({
  language,
  preselectedDoctorId,
}: AppointmentSectionProps) {
  const upcomingDays = useMemo(() => getUpcomingDays(), []);
  const [doctorId, setDoctorId] = useState<string>(
    preselectedDoctorId || DOCTORS[0].id
  );
  const [showDoctorPicker, setShowDoctorPicker] = useState(false);
  const [selectedDayIso, setSelectedDayIso] = useState<string>(
    upcomingDays[0]?.iso ?? ''
  );
  const [selectedSlot, setSelectedSlot] = useState<string>(
    DOCTORS[0].timeSlots[0]
  );
  const [patientName, setPatientName] = useState('');
  const [mobile, setMobile] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (preselectedDoctorId) {
      const found = DOCTORS.find((doc) => doc.id === preselectedDoctorId);
      if (found) {
        setDoctorId(found.id);
        setSelectedSlot(found.timeSlots[0]);
        setBookingRef(null);
      }
    }
  }, [preselectedDoctorId]);

  useEffect(() => {
    if (!showDoctorPicker) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowDoctorPicker(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowDoctorPicker(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [showDoctorPicker]);

  const activeDoctor =
    DOCTORS.find((doc) => doc.id === doctorId) ?? DOCTORS[0];
  const activeDay =
    upcomingDays.find((d) => d.iso === selectedDayIso) ?? upcomingDays[0];

  const copy = {
    eyebrow: { en: 'Book Now', hi: 'अभी बुक करें', mr: 'आत्ताच नोंदणी करा' },
    subline: {
      en: 'Schedule your appointment today and receive attentive care from experienced specialists at published consultation fees.',
      hi: 'आज ही अपनी अपॉइंटमेंट बुक करें और प्रकाशित परामर्श शुल्क के साथ अनुभवी विशेषज्ञों से देखभाल प्राप्त करें।',
      mr: 'आजच तुमची भेट निश्चित करा आणि जाहीर दरांसह अनुभवी तज्ज्ञ डॉक्टरांकडून उपचार मिळवा.',
    },
    selectDoctor: { en: 'Select doctor', hi: 'चिकित्सक चुनें', mr: 'डॉक्टर निवडा' },
    pickDay: { en: 'Pick a day', hi: 'दिन चुनें', mr: 'दिवस निवडा' },
    pickTime: { en: 'Pick a time', hi: 'समय चुनें', mr: 'वेळ निवडा' },
    namePlaceholder: {
      en: 'Patient full name',
      hi: 'रोगी का पूरा नाम',
      mr: 'रुग्णाचे पूर्ण नाव',
    },
    phonePlaceholder: {
      en: '10-digit mobile number',
      hi: '10-अंकीय मोबाइल नंबर',
      mr: '१० अंकी मोबाईल क्रमांक',
    },
    confirmBtn: {
      en: 'Book Appointment',
      hi: 'अपॉइंटमेंट बुक करें',
      mr: 'अपॉइंटमेंट बुक करा',
    },
    invalidErr: {
      en: 'Please enter patient name and a valid 10-digit mobile number.',
      hi: 'कृपया रोगी का नाम और मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।',
      mr: 'कृपया रुग्णाचे नाव आणि वैध १० अंकी मोबाईल क्रमांक नोंदवा.',
    },
    confirmedTitle: {
      en: 'Appointment Confirmed',
      hi: 'अपॉइंटमेंट की पुष्टि हुई',
      mr: 'अपॉइंटमेंट निश्चित झाली',
    },
    bookAnother: {
      en: 'Book another visit',
      hi: 'नया अपॉइंटमेंट बुक करें',
      mr: 'पुन्हा नोंदणी करा',
    },
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = mobile.replace(/\D/g, '');
    if (patientName.trim().length < 2 || cleanedPhone.length < 10) {
      setErrorMsg(copy.invalidErr[language]);
      return;
    }
    setErrorMsg('');
    const code = `AY-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(code);
  };

  return (
    <section id="appointments" className="py-12 sm:py-16 lg:py-[100px] bg-[#F5F7FC]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="rounded-[24px] sm:rounded-[30px] bg-[#011139] p-5 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          <div className="lg:col-span-5 text-white space-y-4 sm:space-y-5">
            <p className="text-sm font-semibold text-[#CCD0FF]">
              {copy.eyebrow[language]}
            </p>
            <h2 className="text-[28px] sm:text-4xl font-bold tracking-tight leading-tight">
              {UI_COPY.sections.bookTitle[language]}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {copy.subline[language]}
            </p>

            <div className="pt-4 border-t border-white/15 space-y-3 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#CCD0FF] shrink-0" />
                <span>{CLINIC_INFO.hours[language]}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#CCD0FF] shrink-0" />
                <span className="font-mono">{CLINIC_INFO.phone}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-5 sm:p-7 shadow-lg">
              {bookingRef ? (
                <div className="py-4 text-center space-y-5">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 inline-flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#011139]">
                      {copy.confirmedTitle[language]}
                    </h3>
                    <p className="font-mono text-sm font-semibold text-[#0145F0] mt-1">
                      Ref: {bookingRef}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#F5F7FC] border border-[#E5ECFD] p-5 text-left space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#4B5563]">Patient</span>
                      <span className="font-semibold text-[#011139]">
                        {patientName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#4B5563]">Doctor</span>
                      <span className="font-semibold text-[#011139]">
                        {activeDoctor.name[language]}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#4B5563]">Registration</span>
                      <span className="text-xs text-[#4B5563]">
                        {activeDoctor.registrationNumber}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#4B5563]">Schedule</span>
                      <span className="font-semibold text-[#011139] font-mono">
                        {activeDay.weekday}, {activeDay.dayNum} {activeDay.monthLabel}{' '}
                        · {selectedSlot}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 pt-2 border-t border-[#E5ECFD]">
                      <span className="text-[#4B5563]">Published OPD Fee</span>
                      <span className="font-mono font-bold text-[#011139]">
                        ₹{activeDoctor.consultationFee}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setBookingRef(null);
                      setPatientName('');
                      setMobile('');
                    }}
                    className="inline-flex items-center justify-center h-11 px-6 rounded-full border border-[#CCD0FF] bg-white hover:bg-[#F5F7FC] text-sm font-semibold text-[#011139] cursor-pointer"
                  >
                    {copy.bookAnother[language]}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div ref={dropdownRef} className="relative">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-2">
                      {copy.selectDoctor[language]}
                    </p>

                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={showDoctorPicker}
                      onClick={() => setShowDoctorPicker((prev) => !prev)}
                      className={`w-full rounded-2xl border p-3.5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                        showDoctorPicker
                          ? 'border-[#0145F0] bg-white ring-4 ring-[#0145F0]/10'
                          : 'border-[#E5ECFD] bg-[#F5F7FC] hover:border-[#CCD0FF]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={activeDoctor.photoUrl}
                          alt={activeDoctor.photoAlt}
                          className="w-12 h-12 rounded-xl object-cover border border-[#E5ECFD] shrink-0"
                          style={{
                            objectPosition: activeDoctor.photoPosition || 'center 20%',
                          }}
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-[#011139] truncate">
                            {activeDoctor.name[language]}
                          </p>
                          <p className="text-xs text-[#4B5563] truncate mt-0.5">
                            {activeDoctor.role[language]} ·{' '}
                            <span className="font-mono font-semibold text-[#011139]">
                              ₹{activeDoctor.consultationFee}
                            </span>
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 transition-all duration-200 ${
                          showDoctorPicker
                            ? 'bg-[#0145F0] text-white rotate-180'
                            : 'bg-white border border-[#DCE5F9] text-[#011139]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <div
                      role="listbox"
                      aria-label={copy.selectDoctor[language]}
                      className={`absolute left-0 right-0 top-full mt-2 z-30 rounded-2xl border border-[#DCE5F9] bg-white shadow-xl p-2 space-y-1 transition-all duration-200 origin-top ${
                        showDoctorPicker
                          ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
                      }`}
                    >
                      {DOCTORS.map((doc) => {
                        const selected = doc.id === activeDoctor.id;
                        return (
                          <button
                            key={doc.id}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              setDoctorId(doc.id);
                              setSelectedSlot(doc.timeSlots[0]);
                              setShowDoctorPicker(false);
                            }}
                            className={`w-full p-3 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#EEF3FE] text-[#011139]'
                                : 'hover:bg-[#F5F7FC] text-[#011139]'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={doc.photoUrl}
                                alt={doc.photoAlt}
                                className="w-10 h-10 rounded-lg object-cover border border-[#E5ECFD] shrink-0"
                                style={{
                                  objectPosition: doc.photoPosition || 'center 20%',
                                }}
                                referrerPolicy="no-referrer"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-[#011139] truncate">
                                  {doc.name[language]}
                                </p>
                                <p className="text-xs text-[#4B5563] truncate">
                                  {doc.role[language]} ·{' '}
                                  <span className="font-mono font-semibold text-[#011139]">
                                    ₹{doc.consultationFee}
                                  </span>
                                </p>
                              </div>
                            </div>

                            {selected && (
                              <span
                                aria-hidden="true"
                                className="w-6 h-6 rounded-full bg-[#0145F0] text-white inline-flex items-center justify-center shrink-0"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-2">
                      {copy.pickDay[language]}
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {upcomingDays.map((day) => {
                        const active = day.iso === activeDay.iso;
                        return (
                          <button
                            key={day.iso}
                            type="button"
                            onClick={() => setSelectedDayIso(day.iso)}
                            className={`py-2.5 rounded-xl border text-center transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#011139] border-[#011139] text-white'
                                : 'bg-white border-[#E5ECFD] text-[#011139] hover:border-[#0145F0]/50'
                            }`}
                          >
                            <span className="block text-[11px] opacity-75">
                              {day.weekday}
                            </span>
                            <span className="block text-sm font-bold font-mono mt-0.5">
                              {day.dayNum}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-2">
                      {copy.pickTime[language]}
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {activeDoctor.timeSlots.map((slot) => {
                        const active = slot === selectedSlot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-2 rounded-xl border font-mono text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#011139] border-[#011139] text-white'
                                : 'bg-white border-[#E5ECFD] text-[#011139] hover:border-[#0145F0]/50'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder={copy.namePlaceholder[language]}
                      className="h-11 px-4 rounded-xl border border-[#E5ECFD] bg-[#F5F7FC] text-sm text-[#011139] placeholder:text-[#4B5563]/70 focus:outline-none focus:bg-white focus:border-[#0145F0]"
                    />
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder={copy.phonePlaceholder[language]}
                      className="h-11 px-4 rounded-xl border border-[#E5ECFD] bg-[#F5F7FC] text-sm text-[#011139] placeholder:text-[#4B5563]/70 focus:outline-none focus:bg-white focus:border-[#0145F0]"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-medium text-red-600" role="alert">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full h-12 rounded-full bg-[#0145F0] hover:bg-[#0039CC] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <CalendarCheck2 className="w-4 h-4" />
                    <span>{copy.confirmBtn[language]}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
