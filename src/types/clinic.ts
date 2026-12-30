export type LanguageCode = 'en' | 'hi' | 'mr';

export interface TrilingualText {
  en: string;
  hi: string;
  mr: string;
}

export type ServiceCategory =
  | 'all'
  | 'opd'
  | 'pathology'
  | 'imaging'
  | 'daycare'
  | 'packages';

export interface ClinicService {
  id: string;
  title: TrilingualText;
  description: TrilingualText;
  meta: TrilingualText;
}

export interface RateItem {
  id: string;
  code: string;
  category: Exclude<ServiceCategory, 'all'>;
  name: TrilingualText;
  turnaround: TrilingualText;
  rateInr: number;
}

export interface DoctorProfile {
  id: string;
  name: TrilingualText;
  role: TrilingualText;
  experienceYears: number;
  consultationFee: number;
  followUpFee: number;
  languagesCount: number;
  qualification: string;
  aboutLine: TrilingualText;
  education: string[];
  registrationNumber: string;
  councilName: TrilingualText;
  timings: TrilingualText;
  shortHours: TrilingualText;
  timeSlots: string[];
  photoUrl: string;
  photoAlt: string;
  photoPosition?: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  location: string;
  service: TrilingualText;
  quote: TrilingualText;
}

export interface FaqItem {
  id: string;
  question: TrilingualText;
  answer: TrilingualText;
}

export interface PatientRightItem {
  number: string;
  title: TrilingualText;
  description: TrilingualText;
}
