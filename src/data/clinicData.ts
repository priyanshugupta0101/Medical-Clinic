import {
  ClinicService,
  DoctorProfile,
  FaqItem,
  PatientReview,
  PatientRightItem,
  RateItem,
  TrilingualText,
} from '../types/clinic';

export const HERO_CLINIC_IMAGE =
  '/src/assets/images/hero_clinic_interior_1798403852504.jpg';
export const HERO_DOCTOR_CUTOUT =
  '/src/assets/images/hero_doctor_cutout.png';
export const LAB_SUITE_IMAGE =
  '/src/assets/images/lab_diagnostics_suite_1798403853489.jpg';
export const CONSULTATION_ROOM_IMAGE =
  '/src/assets/images/clinic_consultation_room_1798655506907.jpg';
export const DAYCARE_BAY_IMAGE =
  '/src/assets/images/clinic_daycare_bay_1798655506741.jpg';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: TrilingualText;
  category: TrilingualText;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-reception',
    src: HERO_CLINIC_IMAGE,
    alt: 'Aayush Clinic sunlit reception and patient waiting hall in Pune',
    title: {
      en: 'Reception & Waiting Wing',
      hi: 'रिसेप्शन और प्रतीक्षा कक्ष',
      mr: 'स्वागत व प्रतीक्षा कक्ष',
    },
    category: { en: 'Reception', hi: 'रिसेप्शन', mr: 'स्वागत कक्ष' },
  },
  {
    id: 'gal-consult',
    src: CONSULTATION_ROOM_IMAGE,
    alt: 'Bright doctor consultation room with desk and examination couch',
    title: {
      en: 'Consultation Room',
      hi: 'परामर्श कक्ष',
      mr: 'डॉक्टर सल्ला कक्ष',
    },
    category: { en: 'OPD Suite', hi: 'ओपीडी कक्ष', mr: 'ओपीडी कक्ष' },
  },
  {
    id: 'gal-lab',
    src: LAB_SUITE_IMAGE,
    alt: 'Automated in-house pathology and blood diagnostic laboratory',
    title: {
      en: 'Pathology & Lab Suite',
      hi: 'पैथोलॉजी और लैब कक्ष',
      mr: 'पॅथॉलॉजी व लॅब',
    },
    category: { en: 'Diagnostics', hi: 'जाँच लैब', mr: 'निदान लॅब' },
  },
  {
    id: 'gal-daycare',
    src: DAYCARE_BAY_IMAGE,
    alt: 'Modern monitored outpatient day-care and IV therapy beds',
    title: {
      en: 'Day-Care & IV Bay',
      hi: 'डे-केयर और IV कक्ष',
      mr: 'डे-केअर व उपचार कक्ष',
    },
    category: { en: 'Day-Care', hi: 'डे-केयर', mr: 'डे-केअर' },
  },
];

export const LANGUAGE_LABELS: Record<'en' | 'hi' | 'mr', string> = {
  en: 'English',
  hi: 'हिन्दी',
  mr: 'मराठी',
};

export const CLINIC_INFO = {
  brandShort: 'Aayush Clinic',
  name: {
    en: 'Aayush Integrated Clinic & Diagnostics',
    hi: 'आयुष इंटीग्रेटेड क्लिनिक एंड डायग्नोस्टिक्स',
    mr: 'आयुष इंटिग्रेटेड क्लिनिक अँड डायग्नोस्टिक्स',
  } as TrilingualText,
  heroHeadline: {
    en: 'Your Trusted Healthcare Partner',
    hi: 'आपका विश्वसनीय स्वास्थ्य साथी',
    mr: 'तुमचा विश्वासार्ह आरोग्य साथीदार',
  } as TrilingualText,
  heroSubline: {
    en: 'Connecting patients with experienced specialists, same-day diagnostics, and transparent rates in English, Hindi, and Marathi.',
    hi: 'अनुभवी विशेषज्ञों, उसी दिन लैब जाँच और अंग्रेज़ी, हिन्दी व मराठी में पारदर्शी दरों के साथ विश्वसनीय चिकित्सा सेवा।',
    mr: 'अनुभवी तज्ज्ञ डॉक्टर, त्याच दिवशी लॅब तपासणी आणि इंग्रजी, हिंदी व मराठीत पारदर्शक दरांसह विश्वासार्ह आरोग्य सेवा.',
  } as TrilingualText,
  addressLine: {
    en: 'Sahyadri Arcade, FC Road, Shivajinagar, Pune 411004',
    hi: 'सह्याद्री आर्केड, एफ.सी. रोड, शिवाजीनगर, पुणे 411004',
    mr: 'सह्याद्री आर्केड, एफ.सी. रोड, शिवाजीनगर, पुणे ४११००४',
  } as TrilingualText,
  hours: {
    en: 'Mon – Sat: 8:00 am – 9:00 pm · Sun: 9:00 am – 2:00 pm',
    hi: 'सोम – शनि: सुबह 8:00 – रात 9:00 · रवि: सुबह 9:00 – दोपहर 2:00',
    mr: 'सोम – शनि: सकाळी ८:०० – रात्री ९:०० · रवि: सकाळी ९:०० – दुपारी २:००',
  } as TrilingualText,
  systemOfMedicine: {
    en: 'Modern Medicine (Allopathy) & Clinical Pathology',
    hi: 'आधुनिक चिकित्सा (एलोपैथी) एवं क्लिनिकल पैथोलॉजी',
    mr: 'आधुनिक वैद्यकशास्त्र (अ‍ॅलोपॅथी) व क्लिनिकल पॅथॉलॉजी',
  } as TrilingualText,
  phone: '+91 20 2553 4820',
  emergencyPhone: '+91 20 2553 4899',
  email: 'care@aayushclinicpune.example.in',
  instagramHandle: '@aayushclinic.pune',
  instagramUrl: 'https://www.instagram.com/aayushclinic.pune',
  googleProfileUrl:
    'https://www.google.com/search?q=Aayush+Integrated+Clinic+FC+Road+Pune',
  googleReviewUrl:
    'https://www.google.com/search?q=Aayush+Integrated+Clinic+FC+Road+Pune#lrd',
  mceaReg: 'MH-PUN-CE-2026-04189',
  grievanceOfficer: 'Mrs. Madhuri Joshi · +91 20 2553 4855',
  supervisingAuthority: 'Pune Municipal Corporation Health Dept. · Helpline 104',
};

export const UI_COPY = {
  nav: {
    about: { en: 'About Us', hi: 'परिचय', mr: 'माहिती' },
    services: { en: 'Services', hi: 'सेवाएं', mr: 'सेवा' },
    rates: { en: 'Rate List', hi: 'दर सूची', mr: 'दरपत्रक' },
    doctors: { en: 'Doctors', hi: 'चिकित्सक', mr: 'डॉक्टर' },
    faq: { en: 'FAQ', hi: 'प्रश्नोत्तर', mr: 'प्रश्न' },
    book: { en: 'Book Appointment', hi: 'अपॉइंटमेंट बुक करें', mr: 'अपॉइंटमेंट घ्या' },
  },
  hero: {
    primaryCta: { en: 'Book Appointment', hi: 'अपॉइंटमेंट बुक करें', mr: 'अपॉइंटमेंट घ्या' },
    secondaryCta: { en: 'View Rate List', hi: 'दर सूची देखें', mr: 'दरपत्रक पहा' },
  },
  sections: {
    aboutTitle: {
      en: 'Compassionate Care. Trusted Experts.',
      hi: 'संवेदनशील देखभाल। विश्वसनीय विशेषज्ञ।',
      mr: 'संवेदनशील सेवा. विश्वासार्ह तज्ज्ञ.',
    },
    trustTitle: {
      en: 'Trusted Care, Every Step of the Way',
      hi: 'हर कदम पर विश्वसनीय चिकित्सा देखभाल',
      mr: 'प्रत्येक टप्प्यावर विश्वासार्ह आरोग्य सेवा',
    },
    servicesTitle: {
      en: 'Comprehensive Healthcare Services',
      hi: 'संपूर्ण चिकित्सा एवं डायग्नोस्टिक सेवाएं',
      mr: 'संपूर्ण वैद्यकीय आणि निदान सेवा',
    },
    ratesTitle: {
      en: 'Official Test & Consultation Rates',
      hi: 'आधिकारिक जाँच एवं परामर्श दरें',
      mr: 'अधिकृत चाचणी व सल्ला दरपत्रक',
    },
    doctorsTitle: {
      en: 'Our Specialists',
      hi: 'हमारे विशेषज्ञ चिकित्सक',
      mr: 'आमचे तज्ज्ञ डॉक्टर',
    },
    reviewsTitle: {
      en: 'Trusted by Patients, Proven by Care',
      hi: 'रोगियों का विश्वास, देखभाल से प्रमाणित',
      mr: 'रुग्णांचा विश्वास, सेवेतून सिद्ध',
    },
    faqTitle: {
      en: 'Have Questions? We Have Answers.',
      hi: 'सवाल हैं? हमारे पास उत्तर हैं।',
      mr: 'प्रश्न आहेत? आमच्याकडे उत्तरे आहेत.',
    },
    bookTitle: {
      en: 'Ready to Schedule Your Visit?',
      hi: 'अपनी विज़िट शेड्यूल करने के लिए तैयार हैं?',
      mr: 'तुमची भेट निश्चित करण्यासाठी तयार आहात?',
    },
  },
};

export const TRUST_METRICS = [
  {
    value: '3,000+',
    label: { en: 'Patients Served', hi: 'संतुष्ट रोगी', mr: 'समाधानी रुग्ण' },
  },
  {
    value: '3',
    label: { en: 'Specialist Doctors', hi: 'विशेषज्ञ डॉक्टर', mr: 'तज्ज्ञ डॉक्टर' },
  },
  {
    value: '24/7',
    label: { en: 'Emergency Care', hi: 'आपातकालीन सेवा', mr: 'तात्काळ सेवा' },
  },
];

export const TRUST_PILLARS = [
  {
    id: 'pillar-expertise',
    title: { en: 'Trusted Expertise', hi: 'विश्वसनीय विशेषज्ञता', mr: 'विश्वासार्ह तज्ज्ञता' },
    description: {
      en: 'Experienced physicians and pathologists delivering thoughtful, evidence-based clinical care.',
      hi: 'अनुभवी चिकित्सक और पैथोलॉजिस्ट जो प्रमाण-आधारित और संवेदनशील देखभाल प्रदान करते हैं।',
      mr: 'अनुभवी फिजिशियन व पॅथॉलॉजिस्टकडून अचूक आणि संवेदनशील वैद्यकीय उपचार.',
    },
  },
  {
    id: 'pillar-rates',
    title: { en: 'Transparent Pricing', hi: 'पारदर्शी दर सूची', mr: 'पारदर्शक दरपत्रक' },
    description: {
      en: 'Every OPD fee and lab tariff published in English, Hindi, and Marathi with itemized bills.',
      hi: 'प्रत्येक ओपीडी और लैब शुल्क अंग्रेज़ी, हिन्दी व मराठी में प्रकाशित और मदवार बिल।',
      mr: 'प्रत्येक सल्ला व तपासणी दर इंग्रजी, हिंदी व मराठीत प्रसिद्ध आणि तपशीलवार बिल.',
    },
  },
  {
    id: 'pillar-reports',
    title: { en: 'Same-Day Diagnostics', hi: 'उसी दिन लैब रिपोर्ट', mr: 'त्याच दिवशी अहवाल' },
    description: {
      en: 'In-house automated pathology and digital imaging released within 4 to 6 hours.',
      hi: 'इन-हाउस स्वचालित पैथोलॉजी और डिजिटल इमेजिंग रिपोर्ट 4 से 6 घंटे में।',
      mr: 'इन-हाऊस पॅथॉलॉजी आणि डिजिटल इमेजिंग अहवाल ४ ते ६ तासांत उपलब्ध.',
    },
  },
  {
    id: 'pillar-emergency',
    title: { en: '24/7 Availability', hi: '24×7 आपातकालीन सहायता', mr: '२४×७ तात्काळ सेवा' },
    description: {
      en: 'Immediate Golden Hour emergency stabilization provided without demanding an advance deposit.',
      hi: 'बिना अग्रिम जमा के तत्काल गोल्डन ऑवर आपातकालीन स्थिरीकरण सहायता।',
      mr: 'आगाऊ रकमेची मागणी न करता तात्काळ गोल्डन अवर स्थिरीकरण उपचार.',
    },
  },
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'srv-opd',
    title: { en: 'OPD Consultation', hi: 'ओपीडी परामर्श', mr: 'ओपीडी सल्ला' },
    description: {
      en: 'Fever, BP & diabetes',
      hi: 'बुखार, बीपी व मधुमेह',
      mr: 'ताप, बीपी व मधुमेह',
    },
    meta: { en: '₹350 – ₹800', hi: '₹350 – ₹800', mr: '₹३५० – ₹८००' },
  },
  {
    id: 'srv-lab',
    title: { en: 'Blood & Lab Tests', hi: 'रक्त व लैब जाँच', mr: 'रक्त व लॅब तपासणी' },
    description: {
      en: 'Same-day reports',
      hi: 'उसी दिन रिपोर्ट',
      mr: 'त्याच दिवशी अहवाल',
    },
    meta: { en: '4–6 hrs', hi: '4–6 घंटे', mr: '४–६ तास' },
  },
  {
    id: 'srv-cardiac',
    title: { en: 'ECG & X-Ray', hi: 'ईसीजी व एक्स-रे', mr: 'ईसीजी व एक्स-रे' },
    description: {
      en: 'Digital imaging',
      hi: 'डिजिटल इमेजिंग',
      mr: 'डिजिटल इमेजिंग',
    },
    meta: { en: 'Instant report', hi: 'तत्काल रिपोर्ट', mr: 'तात्काळ अहवाल' },
  },
  {
    id: 'srv-daycare',
    title: { en: 'Day-Care & IV', hi: 'डे-केयर व IV', mr: 'डे-केअर व सलाईन' },
    description: {
      en: '6 monitored beds',
      hi: '6 डे-केयर बेड',
      mr: '६ डे-केअर बेड्स',
    },
    meta: { en: '6 Beds', hi: '6 बेड', mr: '६ बेड्स' },
  },
  {
    id: 'srv-home',
    title: { en: 'Home Collection', hi: 'होम कलेक्शन', mr: 'घरपोच तपासणी' },
    description: {
      en: 'Doorstep sample pickup',
      hi: 'घर से सैंपल संग्रह',
      mr: 'घरपोच नमुना संकलन',
    },
    meta: { en: 'From 7:30 am', hi: 'सुबह 7:30 से', mr: 'सकाळी ७:३० पासून' },
  },
  {
    id: 'srv-pkg',
    title: { en: 'Health Checkups', hi: 'स्वास्थ्य पैकेज', mr: 'आरोग्य पॅकेजेस' },
    description: {
      en: 'Full body panels',
      hi: 'पूर्ण शरीर जाँच',
      mr: 'संपूर्ण शरीर तपासणी',
    },
    meta: { en: 'From ₹1,850', hi: '₹1,850 से', mr: '₹१,८५० पासून' },
  },
];

export const CATEGORY_LABELS: Record<
  'all' | 'opd' | 'pathology' | 'imaging' | 'daycare' | 'packages',
  TrilingualText
> = {
  all: { en: 'All', hi: 'सभी', mr: 'सर्व' },
  opd: { en: 'OPD', hi: 'ओपीडी', mr: 'ओपीडी' },
  pathology: { en: 'Pathology', hi: 'पैथोलॉजी', mr: 'पॅथॉलॉजी' },
  imaging: { en: 'Imaging', hi: 'इमेजिंग', mr: 'इमेजिंग' },
  daycare: { en: 'Day-Care', hi: 'डे-केयर', mr: 'डे-केअर' },
  packages: { en: 'Packages', hi: 'पैकेज', mr: 'पॅकेजेस' },
};

export const RATE_ITEMS: RateItem[] = [
  {
    id: 'opd-gp',
    code: 'OPD-01',
    category: 'opd',
    name: {
      en: 'General Physician Consultation',
      hi: 'जनरल फिजिशियन परामर्श',
      mr: 'जनरल फिजिशियन तपासणी',
    },
    turnaround: { en: '15–20 mins', hi: '15–20 मिनट', mr: '१५–२० मिनिटे' },
    rateInr: 600,
  },
  {
    id: 'opd-diab',
    code: 'OPD-02',
    category: 'opd',
    name: {
      en: 'Senior Diabetologist Consultation',
      hi: 'वरिष्ठ मधुमेह विशेषज्ञ परामर्श',
      mr: 'वरिष्ठ मधुमेह तज्ज्ञ सल्ला',
    },
    turnaround: { en: '20–25 mins', hi: '20–25 मिनट', mr: '२०–२५ मिनिटे' },
    rateInr: 800,
  },
  {
    id: 'opd-followup',
    code: 'OPD-03',
    category: 'opd',
    name: {
      en: 'Follow-up Review (Within 7 Days)',
      hi: 'फॉलो-अप समीक्षा (7 दिनों में)',
      mr: 'फॉलो-अप तपासणी (७ दिवसांत)',
    },
    turnaround: { en: '10–15 mins', hi: '10–15 मिनट', mr: '१०–१५ मिनिटे' },
    rateInr: 350,
  },
  {
    id: 'lab-cbc',
    code: 'LAB-101',
    category: 'pathology',
    name: {
      en: 'Complete Blood Count (CBC + ESR)',
      hi: 'संपूर्ण रक्त गणना (CBC + ESR)',
      mr: 'संपूर्ण रक्त गणना (CBC + ESR)',
    },
    turnaround: { en: '4 Hours', hi: '4 घंटे', mr: '४ तास' },
    rateInr: 300,
  },
  {
    id: 'lab-fbs',
    code: 'LAB-102',
    category: 'pathology',
    name: {
      en: 'Fasting Blood Sugar (FBS)',
      hi: 'खाली पेट रक्त शर्करा (FBS)',
      mr: 'उपाशीपोटी रक्तातील साखर (FBS)',
    },
    turnaround: { en: '2 Hours', hi: '2 घंटे', mr: '२ तास' },
    rateInr: 80,
  },
  {
    id: 'lab-hba1c',
    code: 'LAB-104',
    category: 'pathology',
    name: {
      en: 'HbA1c (3-Month Sugar Avg.)',
      hi: 'एचबीए1सी (3 माह औसत शुगर)',
      mr: 'एचबीए१सी (३ महिने साखर)',
    },
    turnaround: { en: '6 Hours', hi: '6 घंटे', mr: '६ तास' },
    rateInr: 450,
  },
  {
    id: 'lab-lipid',
    code: 'LAB-108',
    category: 'pathology',
    name: {
      en: 'Lipid Profile',
      hi: 'लिपिड प्रोफ़ाइल',
      mr: 'लिपिड प्रोफाइल',
    },
    turnaround: { en: '6 Hours', hi: '6 घंटे', mr: '६ तास' },
    rateInr: 550,
  },
  {
    id: 'lab-thyroid',
    code: 'LAB-112',
    category: 'pathology',
    name: {
      en: 'Thyroid Profile (T3, T4, TSH)',
      hi: 'थायरॉइड जाँच (T3, T4, TSH)',
      mr: 'थायरॉईड तपासणी (T3, T4, TSH)',
    },
    turnaround: { en: '6 Hours', hi: '6 घंटे', mr: '६ तास' },
    rateInr: 500,
  },
  {
    id: 'lab-lft-kft',
    code: 'LAB-119',
    category: 'pathology',
    name: {
      en: 'Liver & Kidney Panel (LFT + KFT)',
      hi: 'लिवर एवं किडनी पैनल (LFT + KFT)',
      mr: 'यकृत व मूत्रपिंड पॅनेल (LFT + KFT)',
    },
    turnaround: { en: '6 Hours', hi: '6 घंटे', mr: '६ तास' },
    rateInr: 950,
  },
  {
    id: 'img-ecg',
    code: 'IMG-201',
    category: 'imaging',
    name: {
      en: '12-Lead Digital ECG',
      hi: '12-लीड डिजिटल ईसीजी',
      mr: '१२-लीड डिजिटल ईसीजी',
    },
    turnaround: { en: '20 Mins', hi: '20 मिनट', mr: '२० मिनिटे' },
    rateInr: 300,
  },
  {
    id: 'img-xray',
    code: 'IMG-204',
    category: 'imaging',
    name: {
      en: 'Digital Chest X-Ray (PA View)',
      hi: 'डिजिटल चेस्ट एक्स-रे',
      mr: 'डिजिटल छातीचा एक्स-रे',
    },
    turnaround: { en: '45 Mins', hi: '45 मिनट', mr: '४५ मिनिटे' },
    rateInr: 450,
  },
  {
    id: 'img-usg',
    code: 'IMG-209',
    category: 'imaging',
    name: {
      en: 'Ultrasonography (Abdomen & Pelvis)',
      hi: 'अल्ट्रासोनोग्राफी (पेट एवं श्रोणि)',
      mr: 'सोनोग्राफी (पोट व ओटीपोट)',
    },
    turnaround: { en: '1 Hour', hi: '1 घंटा', mr: '१ तास' },
    rateInr: 1200,
  },
  {
    id: 'day-iv',
    code: 'DAY-301',
    category: 'daycare',
    name: {
      en: 'Day-Care Bed & IV Observation (4 Hrs)',
      hi: 'डे-केयर बेड एवं IV अवलोकन (4 घंटे)',
      mr: 'डे-केयर बेड व सलाईन उपचार (४ तास)',
    },
    turnaround: { en: 'Up to 4 Hrs', hi: '4 घंटे तक', mr: '४ तासांपर्यंत' },
    rateInr: 900,
  },
  {
    id: 'pkg-basic',
    code: 'PKG-401',
    category: 'packages',
    name: {
      en: 'Essential Preventive Health Check (42 Tests)',
      hi: 'आवश्यक निवारक स्वास्थ्य जांच (42 जांच)',
      mr: 'मूलभूत प्रतिबंधात्मक आरोग्य तपासणी (४२ चाचण्या)',
    },
    turnaround: { en: 'Same Day', hi: 'उसी दिन', mr: 'त्याच दिवशी' },
    rateInr: 1850,
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-deshmukh',
    name: {
      en: 'Dr. Rajesh Deshmukh',
      hi: 'डॉ. राजेश देशमुख',
      mr: 'डॉ. राजेश देशमुख',
    },
    role: {
      en: 'Senior Physician & Diabetologist',
      hi: 'वरिष्ठ चिकित्सक एवं मधुमेह विशेषज्ञ',
      mr: 'वरिष्ठ फिजिशियन व मधुमेह तज्ज्ञ',
    },
    experienceYears: 18,
    consultationFee: 800,
    followUpFee: 350,
    languagesCount: 3,
    qualification: 'MBBS, MD (General Medicine), Fellowship in Diabetology',
    aboutLine: {
      en: 'Leads internal medicine and diabetes reversal care in Pune with evidence-based treatment plans and transparent cost estimates.',
      hi: 'पुणे में इंटरनल मेडिसिन और मधुमेह देखभाल का नेतृत्व करते हैं। अंग्रेज़ी, हिन्दी और मराठी में परामर्श।',
      mr: 'पुण्यात इंटरनल मेडिसिन व मधुमेह उपचारांचे नेतृत्व करतात. इंग्रजी, हिंदी व मराठीत सल्ला.',
    },
    education: [
      'MBBS — B.J. Government Medical College, Pune',
      'MD (General Medicine) — KEM Hospital, Mumbai',
      'Fellowship in Diabetology — Chennai',
    ],
    registrationNumber: 'MMC Reg. No. 2008/04/1192',
    councilName: {
      en: 'Maharashtra Medical Council, Mumbai',
      hi: 'महाराष्ट्र मेडिकल काउंसिल, मुंबई',
      mr: 'महाराष्ट्र मेडिकल कौन्सिल, मुंबई',
    },
    timings: {
      en: 'Monday to Saturday, 9:30 am – 1:30 pm & 5:30 pm – 8:30 pm',
      hi: 'सोमवार से शनिवार, सुबह 9:30 – 1:30 और शाम 5:30 – 8:30',
      mr: 'सोमवार ते शनिवार, सकाळी ९:३० – १:३० आणि सायं. ५:३० – ८:३०',
    },
    shortHours: {
      en: 'Mon–Sat · 9:30 am – 1:30 pm',
      hi: 'सोम–शनि · सुबह 9:30 – 1:30',
      mr: 'सोम–शनि · स. ९:३० – दु. १:३०',
    },
    timeSlots: ['09:30', '10:00', '10:30', '11:00', '17:30', '18:30'],
    photoUrl: '/src/assets/images/doctor_portrait_1_1798403852458.jpg',
    photoAlt: 'Dr. Rajesh Deshmukh, Senior Physician and Diabetologist',
    photoPosition: 'center 16%',
  },
  {
    id: 'dr-kulkarni',
    name: {
      en: 'Dr. Snehal Kulkarni',
      hi: 'डॉ. स्नेहल कुलकर्णी',
      mr: 'डॉ. स्नेहल कुलकर्णी',
    },
    role: {
      en: 'Chief Pathologist & Lab Director',
      hi: 'मुख्य पैथोलॉजिस्ट एवं लैब निदेशक',
      mr: 'मुख्य पॅथॉलॉजिस्ट व लॅब संचालक',
    },
    experienceYears: 12,
    consultationFee: 500,
    followUpFee: 300,
    languagesCount: 3,
    qualification: 'MBBS, MD (Pathology), Certified NABL Assessor',
    aboutLine: {
      en: 'Directs laboratory quality assurance and personally reviews every hematology, thyroid, and infectious serology report.',
      hi: 'प्रयोगशाला गुणवत्ता नियंत्रण का निर्देशन करती हैं और हर रिपोर्ट की स्वयं समीक्षा करती हैं।',
      mr: 'प्रयोगशाळा गुणवत्ता नियंत्रणाचे नेतृत्व करतात आणि प्रत्येक अहवालाची स्वतः तपासणी करतात.',
    },
    education: [
      'MBBS — Government Medical College, Miraj',
      'MD (Pathology) — BYL Nair Hospital, Mumbai',
      'ISO 15189:2022 NABL Quality Certification',
    ],
    registrationNumber: 'MMC Reg. No. 2014/09/3845',
    councilName: {
      en: 'Maharashtra Medical Council, Mumbai',
      hi: 'महाराष्ट्र मेडिकल काउंसिल, मुंबई',
      mr: 'महाराष्ट्र मेडिकल कौन्सिल, मुंबई',
    },
    timings: {
      en: 'Monday to Saturday, 8:00 am – 4:00 pm',
      hi: 'सोमवार से शनिवार, सुबह 8:00 – शाम 4:00',
      mr: 'सोमवार ते शनिवार, सकाळी ८:०० – सायं. ४:००',
    },
    shortHours: {
      en: 'Mon–Sat · 8:00 am – 4:00 pm',
      hi: 'सोम–शनि · सुबह 8:00 – शाम 4:00',
      mr: 'सोम–शनि · स. ८:०० – सायं. ४:००',
    },
    timeSlots: ['08:30', '09:30', '10:30', '11:30', '14:00', '15:00'],
    photoUrl: '/src/assets/images/doctor_portrait_2_1798403851439.jpg',
    photoAlt: 'Dr. Snehal Kulkarni, Chief Pathologist',
    photoPosition: 'center 18%',
  },
  {
    id: 'dr-sharma',
    name: {
      en: 'Dr. Priya Sharma',
      hi: 'डॉ. प्रिया शर्मा',
      mr: 'डॉ. प्रिया शर्मा',
    },
    role: {
      en: 'Consultant Physician',
      hi: 'कंसल्टेंट फिजिशियन',
      mr: 'सल्लागार फिजिशियन',
    },
    experienceYears: 14,
    consultationFee: 600,
    followUpFee: 350,
    languagesCount: 3,
    qualification: 'MBBS, MD (General Medicine), PG Dip. Preventive Cardiology',
    aboutLine: {
      en: 'Specializes in adult general medicine, preventive cardiology, and unhurried report consultations in English, Hindi, and Marathi.',
      hi: 'वयस्क सामान्य चिकित्सा, निवारक हृदय देखभाल और स्पष्ट रिपोर्ट परामर्श में विशेषज्ञ।',
      mr: 'सामान्य वैद्यकीय उपचार, हृदयविकार प्रतिबंध आणि स्पष्ट अहवाल सल्लामसलत तज्ज्ञ.',
    },
    education: [
      'MBBS — IGGMC, Nagpur',
      'MD (General Medicine) — JJ Hospital, Mumbai',
      'PG Diploma in Preventive Cardiology — Pune',
    ],
    registrationNumber: 'MMC Reg. No. 2012/06/2418',
    councilName: {
      en: 'Maharashtra Medical Council, Mumbai',
      hi: 'महाराष्ट्र मेडिकल काउंसिल, मुंबई',
      mr: 'महाराष्ट्र मेडिकल कौन्सिल, मुंबई',
    },
    timings: {
      en: 'Monday to Saturday, 10:00 am – 2:00 pm & 6:00 pm – 9:00 pm',
      hi: 'सोमवार से शनिवार, सुबह 10:00 – 2:00 और शाम 6:00 – 9:00',
      mr: 'सोमवार ते शनिवार, सकाळी १०:०० – २:०० आणि सायं. ६:०० – ९:००',
    },
    shortHours: {
      en: 'Mon–Sat · 10:00 am – 2:00 pm',
      hi: 'सोम–शनि · सुबह 10:00 – दोपहर 2:00',
      mr: 'सोम–शनि · स. १०:०० – दु. २:००',
    },
    timeSlots: ['10:00', '10:30', '11:00', '11:30', '18:00', '19:00'],
    photoUrl: '/src/assets/images/doctor_portrait_3_1798403851951.jpg',
    photoAlt: 'Dr. Priya Sharma, Consultant Physician',
    photoPosition: 'center 62%',
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    patientName: 'Suhas Patwardhan',
    location: 'Kothrud, Pune',
    service: { en: 'Diabetology OPD', hi: 'मधुमेह ओपीडी', mr: 'मधुमेह ओपीडी' },
    quote: {
      en: 'We checked the Marathi rate list online beforehand and our final itemized bill matched ₹1,250 to the rupee.',
      hi: 'हमने पहले ही दर सूची देख ली थी और अंतिम मदवार बिल बिल्कुल ₹1,250 ही आया।',
      mr: 'आम्ही आधीच मराठी दरपत्रक पाहिले होते आणि आमचे अंतिम बिल अगदी ₹१,२५० इतकेच आले.',
    },
  },
  {
    id: 'rev-2',
    patientName: 'Imran Shaikh',
    location: 'Camp, Pune',
    service: { en: 'Dengue & Day-Care', hi: 'डेंगू एवं डे-केयर', mr: 'डेंग्यू व डे-केअर' },
    quote: {
      en: 'Day-care observation started immediately without an advance deposit, and our dengue report arrived in 3 hours.',
      hi: 'बिना अग्रिम जमा के तुरंत देखभाल शुरू हुई और डेंगू रिपोर्ट 3 घंटे में मिल गई।',
      mr: 'आगाऊ रकमेविना तात्काळ उपचार सुरू झाले आणि डेंग्यूचा अहवाल ३ तासांत मिळाला.',
    },
  },
  {
    id: 'rev-3',
    patientName: 'Kavita Joshi',
    location: 'Deccan, Pune',
    service: { en: 'Preventive Package', hi: 'निवारक स्वास्थ्य पैकेज', mr: 'आरोग्य पॅकेज' },
    quote: {
      en: 'They collected my mother’s fasting sample at home at 7:45 am and Dr. Sharma reviewed all 42 tests that evening.',
      hi: 'उन्होंने मेरी माँ का सैंपल घर से लिया और उसी शाम डॉ. शर्मा ने सभी 42 जाँचों की समीक्षा की।',
      mr: 'त्यांनी माझ्या आईचा नमुना घरून घेतला आणि त्याच संध्याकाळी डॉ. शर्मा यांनी सर्व अहवाल तपासले.',
    },
  },
  {
    id: 'rev-4',
    patientName: 'Nitin Gokhale',
    location: 'Baner, Pune',
    service: { en: 'Cardiac ECG & Lab', hi: 'ईसीजी एवं लैब जाँच', mr: 'ईसीजी व लॅब तपासणी' },
    quote: {
      en: 'Clean clinic, zero waiting-room confusion, and Dr. Deshmukh explained every blood marker calmly in Hindi and English.',
      hi: 'साफ़ क्लिनिक, कोई भ्रम नहीं, और डॉ. देशमुख ने हर रिपोर्ट को शांत होकर हिन्दी और अंग्रेज़ी में समझाया।',
      mr: 'स्वच्छ क्लिनिक, कोणताही गोंधळ नाही आणि डॉ. देशमुख यांनी प्रत्येक अहवाल सोप्या भाषेत समजावून सांगितला.',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'Are consultation and test rates guaranteed not to exceed the website list?',
      hi: 'क्या परामर्श और जाँच शुल्क वेबसाइट पर दी गई सूची से अधिक नहीं होंगे?',
      mr: 'तपासणी आणि सल्ल्याचे दर वेबसाइटवरील दरपत्रकापेक्षा जास्त आकारले जात नाहीत का?',
    },
    answer: {
      en: 'Yes. Under the Maharashtra Clinical Establishments framework, we are legally bound to charge at or below the trilingual rates published on this website and our waiting-room board, with a detailed itemized bill for every visit.',
      hi: 'हाँ। महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट्स नियमों के तहत हम वेबसाइट और क्लिनिक बोर्ड पर प्रदर्शित दरों से अधिक शुल्क नहीं लेते और हर बिल मदवार देते हैं।',
      mr: 'होय. महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स कायद्यानुसार वेबसाइट आणि क्लिनिक बोर्डवर जाहीर केलेल्या दरापेक्षा जास्त शुल्क आकारले जात नाही आणि प्रत्येक बिलाचा तपशील दिला जातो.',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'Do emergency patients have to pay an advance deposit before stabilization?',
      hi: 'क्या आपातकालीन रोगियों को प्राथमिक उपचार से पहले अग्रिम जमा देना होता है?',
      mr: 'तात्काळ रुग्णांना प्राथमिक स्थिरीकरणापूर्वी आगाऊ अनामत रक्कम भरावी लागते का?',
    },
    answer: {
      en: 'No. Priority Golden Hour stabilization and basic life support are provided immediately without demanding an advance deposit.',
      hi: 'नहीं। आपातकालीन रोगियों को बिना किसी अग्रिम जमा की मांग के तत्काल गोल्डन ऑवर स्थिरीकरण प्रदान किया जाता है।',
      mr: 'नाही. तात्काळ रुग्णांना कोणत्याही आगाऊ रकमेची मागणी न करता गोल्डन अवरमध्ये तातडीचे स्थिरीकरण दिले जाते.',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'How can I verify a doctor’s qualification and Medical Council registration?',
      hi: 'मैं डॉक्टर की योग्यता और मेडिकल काउंसिल पंजीकरण कैसे सत्यापित कर सकता हूँ?',
      mr: 'डॉक्टरांची पात्रता आणि मेडिकल कौन्सिल नोंदणी क्रमांक कसा तपासावा?',
    },
    answer: {
      en: 'Every specialist card in the Doctors section displays their full degree qualification and Maharashtra Medical Council (MMC) registration number. Click any doctor to inspect their complete credentials.',
      hi: 'चिकित्सक अनुभाग में प्रत्येक डॉक्टर की डिग्री और महाराष्ट्र मेडिकल काउंसिल (MMC) पंजीकरण संख्या प्रदर्शित है। पूर्ण विवरण देखने के लिए किसी भी डॉक्टर पर क्लिक करें।',
      mr: 'डॉक्टर विभागात प्रत्येक डॉक्टरांची पदवी आणि महाराष्ट्र मेडिकल कौन्सिल (MMC) नोंदणी क्रमांक दिला आहे. संपूर्ण माहितीसाठी कोणत्याही डॉक्टरवर क्लिक करा.',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'How does morning home sample collection work?',
      hi: 'सुबह का होम सैंपल कलेक्शन कैसे काम करता है?',
      mr: 'सकाळचे घरपोच रक्त नमुना संकलन कसे केले जाते?',
    },
    answer: {
      en: 'Fasting sample collections start at 7:30 am Monday through Saturday. Book a visit online or call our reception desk, and digital pathologist-signed reports are delivered the same afternoon.',
      hi: 'सोमवार से शनिवार सुबह 7:30 बजे से होम कलेक्शन शुरू होता है। ऑनलाइन या फोन द्वारा स्लॉट बुक करें; रिपोर्ट उसी दोपहर मिल जाती है।',
      mr: 'सोमवार ते शनिवार सकाळी ७:३० पासून घरपोच सेवा उपलब्ध आहे. ऑनलाइन किंवा फोनद्वारे नोंदणी करा; अहवाल त्याच दुपारी मिळतात.',
    },
  },
];

export const PATIENT_CHARTER: PatientRightItem[] = [
  {
    number: '01',
    title: {
      en: 'Trilingual Rate Display & Zero Overcharging',
      hi: 'त्रिभाषी दर सूची और अधिक शुल्क नहीं',
      mr: 'त्रिभाषिक दरपत्रक व जादा शुल्क नाही',
    },
    description: {
      en: 'All rates are published in English, Hindi, and Marathi; patients are never charged above displayed tariffs.',
      hi: 'सभी दरें अंग्रेज़ी, हिन्दी और मराठी में प्रकाशित हैं; घोषित दरों से अधिक शुल्क नहीं लिया जाता।',
      mr: 'सर्व दर इंग्रजी, हिंदी व मराठीत प्रसिद्ध केले आहेत; जाहीर दरापेक्षा जास्त शुल्क आकारले जात नाही.',
    },
  },
  {
    number: '02',
    title: {
      en: 'Written Estimate & Itemized Billing',
      hi: 'लिखित लागत अनुमान और मदवार बिल',
      mr: 'लेखी अंदाज व तपशीलवार बिल',
    },
    description: {
      en: 'Every patient receives a clear itemized bill and written estimate prior to planned procedures.',
      hi: 'प्रत्येक रोगी को मदवार बिल और नियोजित प्रक्रियाओं से पहले लिखित अनुमान दिया जाता है।',
      mr: 'प्रत्येक रुग्णास तपशीलवार बिल आणि उपचारापूर्वी लेखी अंदाज दिला जातो.',
    },
  },
  {
    number: '03',
    title: {
      en: 'Emergency Care Without Advance Deposit',
      hi: 'बिना अग्रिम जमा के आपातकालीन देखभाल',
      mr: 'आगाऊ रकमेविना तात्काळ उपचार',
    },
    description: {
      en: 'Priority emergency stabilization is provided immediately without demanding an advance deposit.',
      hi: 'बिना किसी अग्रिम जमा के तत्काल आपातकालीन स्थिरता प्रदान की जाती है।',
      mr: 'आगाऊ रकमेची मागणी न करता तात्काळ स्थिरीकरण उपचार दिले जातात.',
    },
  },
  {
    number: '04',
    title: {
      en: 'Medical Records, Informed Consent & Grievance Desk',
      hi: 'चिकित्सा रिकॉर्ड, सहमति और शिकायत निवारण',
      mr: 'वैद्यकीय नोंदी, संमती व तक्रार निवारण',
    },
    description: {
      en: 'Right to medical record copies, informed consent, second opinion, privacy, and direct grievance escalation.',
      hi: 'मेडिकल रिकॉर्ड की प्रति, सूचित सहमति, दूसरी राय, गोपनीयता और शिकायत निवारण का अधिकार।',
      mr: 'वैद्यकीय नोंदींच्या प्रती, संमती, दुसरा सल्ला, गोपनीयता आणि तक्रार निवारणाचा हक्क.',
    },
  },
];
