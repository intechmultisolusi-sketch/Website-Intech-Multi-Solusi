import { Language } from '../context/LanguageContext';

export const INTECH_LOGO = '/assets/aistudio/LOGO_INTECH_-_1_503038d4.png';
export const MEDIKAHIS_LOGO = '/assets/aistudio/MedikaHIS_10375a28.png';
export const MEDIKALAB_LOGO = '/assets/aistudio/MedikaLab_7adcba76.png';
export const MEDIKAENVIRO_LOGO = '/assets/aistudio/MedikaEnviro_310eed70.png';

export const MEDIKAHIS_FLYERS = {
  classification: '/assets/aistudio/FLYER_1_b6886b00.jpeg',
  modules: '/assets/aistudio/FLYER_2_c6852342.jpeg',
  overview: '/assets/aistudio/FLYER_3_f523f3d5.jpeg',
};

export const MEDIKAENVIRO_SCREENS = {
  dashboard: '/assets/aistudio/image_bf7498ae.png',
  analysis: '/assets/aistudio/image_875e31fa.png',
};

export interface HealthcareSolution {
  id: string;
  name: string;
  shortName: string;
  category: 'core' | 'lab' | 'clinical' | 'integration' | 'analytics';
  badge?: string;
  logo?: string;
  logoAlt?: string;
  dedicatedPage?: string;
  tagline: string;
  description: string;
  detailedScope: string[];
  keyBenefits: string[];
  interfaceProtocols?: string[];
  customizable: boolean;
}

export interface IndustryItem {
  id: string;
  name: string;
  category: 'healthcare' | 'supporting';
  description: string;
  keyNeeds: string[];
  solutions: string[];
}

export interface WorkingStep {
  step: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  content: string[];
}

export interface MedikaHisPreset {
  id: 'type-a' | 'type-b' | 'type-c' | 'type-d' | 'type-d-pratama';
  label: string;
  bedCapacity: string;
  activeModules: string;
  moduleCount: number;
  totalModules: number;
  shortDesc: string;
  detailDesc: string;
  accentClass: string;
  badgeClass: string;
  borderClass: string;
  includedTags: string[];
}

export const getCompanyInfo = (lang: Language) => ({
  name: 'PT. Intech Multi Solusi',
  shortName: 'Intech Multi Solusi',
  tagline:
    lang === 'en'
      ? 'Integrated Technology & Digital Transformation Partner'
      : 'Integrated Technology & Digital Transformation Partner',
  brandStatement:
    lang === 'en'
      ? 'Building Digital Solutions for a Smarter, More Efficient, and Integrated Future.'
      : 'Membangun Solusi Digital untuk Masa Depan yang Lebih Modern, Efisien, dan Terintegrasi.',
  positioning:
    'A trusted technology partner for hospitals, clinical laboratories, diagnostic laboratories, and healthcare organizations.',
  trustStatement: 'Technology Solutions Designed Around Your Healthcare Workflow.',
  address:
    'Jl. Bintaro Raya Selatan No. 8, Kebayoran Lama Utara, Kecamatan Kebayoran Lama, Jakarta Selatan, DKI Jakarta 12240, Indonesia',
  email: 'info@intechmultisolusi.id',
  phone: '+62 811-1660-6915',
  phoneRaw: '6281116606915',
  website: 'www.intechmultisolusi.id',
  coreValues:
    lang === 'en'
      ? [
          {
            name: 'Integrity',
            desc: 'Upholding honesty, medical data confidentiality, and professional ethics in every partnership.',
          },
          {
            name: 'Innovation',
            desc: 'Continuously adopting modern technologies to deliver relevant and efficient solutions.',
          },
          {
            name: 'Collaboration',
            desc: 'Working closely with hospital and laboratory stakeholders to deliver fit-for-purpose systems.',
          },
          {
            name: 'Excellence',
            desc: 'Committed to code quality, system stability, and resilient software architecture.',
          },
          {
            name: 'Adaptability',
            desc: 'Flexible in responding to unique operational workflows and evolving healthcare regulations.',
          },
          {
            name: 'Customer Focus',
            desc: 'Listening closely and designing interfaces and systems centered around real users.',
          },
        ]
      : [
          {
            name: 'Integrity',
            desc: 'Menjunjung tinggi kejujuran, kerahasiaan data medis, dan etika profesional dalam setiap kemitraan.',
          },
          {
            name: 'Innovation',
            desc: 'Terus mengadopsi kemajuan teknologi terkini demi menghadirkan solusi yang relevan dan efisien.',
          },
          {
            name: 'Collaboration',
            desc: 'Bekerja bersama pemangku kepentingan rumah sakit dan laboratorium untuk solusi yang tepat guna.',
          },
          {
            name: 'Excellence',
            desc: 'Berkomitmen pada kualitas kode, stabilitas sistem, dan arsitektur perangkat lunak yang kokoh.',
          },
          {
            name: 'Adaptability',
            desc: 'Fleksibel merespons keunikan alur kerja operasional dan dinamika regulasi kesehatan.',
          },
          {
            name: 'Customer Focus',
            desc: 'Mendengarkan dan merancang antarmuka serta sistem yang berpusat pada kenyamanan pengguna nyata.',
          },
        ],
  vision:
    lang === 'en'
      ? 'To become a trusted technology and digital transformation company delivering innovative, integrated, and sustainable solutions that empower modern industries across Indonesia.'
      : 'Menjadi perusahaan teknologi dan transformasi digital terpercaya yang menghadirkan solusi inovatif, terintegrasi, dan berkelanjutan untuk mendukung perkembangan industri modern di Indonesia.',
  aboutSummary:
    lang === 'en'
      ? 'PT. Intech Multi Solusi operates in information technology, healthcare instruments, healthcare technology, custom software development, and digital transformation consulting. We serve as a strategic partner for government institutions, hospitals, laboratories, clinics, private enterprises, and other industrial sectors.'
      : 'PT. Intech Multi Solusi merupakan perusahaan yang bergerak di bidang teknologi informasi, healthcare instrument, healthcare technology, pengembangan perangkat lunak, dan konsultasi transformasi digital. Perusahaan hadir sebagai mitra strategis bagi institusi pemerintah, rumah sakit, laboratorium, klinik, perusahaan swasta, dan sektor industri lainnya.',
});

export const COMPANY_INFO = getCompanyInfo('id');

export const getMedikaHisPresets = (lang: Language): MedikaHisPreset[] => [
  {
    id: 'type-a',
    label: lang === 'en' ? 'Type A Hospital' : 'RS Tipe A',
    bedCapacity: lang === 'en' ? '250 – 400+ Beds' : '250 – 400+ TT',
    activeModules: lang === 'en' ? '43 / 44 Active Modules' : '43 / 44 Modul Aktif',
    moduleCount: 43,
    totalModules: 44,
    shortDesc:
      lang === 'en'
        ? 'National Referral & Teaching: Special Subspecialties, Residency Training, ICU, OR, Blood Bank & INA-CBG.'
        : 'Rujukan Nasional & Pendidikan: Subspesialis Khusus, Diklat PPDS, ICU, IBS, BDRS & INA-CBG.',
    detailDesc:
      lang === 'en'
        ? 'Full hospital module suite including Special Subspecialties (Chemotherapy, Cath Lab, Radiotherapy), NICU/PICU, ICU/ICCU, Hemodialysis, Residency/PPDS Training, Blood Bank (BDRS), Quality/PPI, IPSRS, Mortuary, SISRUTE & INA-CBG.'
        : 'Seluruh modul RS aktif penuh termasuk Subspesialis Khusus (Kemoterapi, Cath Lab, Radioterapi), NICU/PICU, ICU/ICCU, Hemodialisa, Diklat/PPDS, BDRS, Mutu/PPI, IPSRS, Kamar Jenazah, SISRUTE & INA-CBG.',
    accentClass: 'bg-violet-600 text-white',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
    borderClass: 'border-violet-500 ring-2 ring-violet-100',
    includedTags:
      lang === 'en'
        ? ['Cath Lab & Chemo', 'Radiotherapy', 'NICU/PICU & ICU', 'BDRS & Teaching', 'SISRUTE & INA-CBG']
        : ['Cath Lab & Kemoterapi', 'Radioterapi', 'NICU/PICU & ICU', 'BDRS & Diklat PPDS', 'SISRUTE & INA-CBG'],
  },
  {
    id: 'type-b',
    label: lang === 'en' ? 'Type B Hospital' : 'RS Tipe B',
    bedCapacity: lang === 'en' ? '200 – 400 Beds' : '200 – 400 TT',
    activeModules: lang === 'en' ? '42 / 44 Active Modules' : '42 / 44 Modul Aktif',
    moduleCount: 42,
    totalModules: 44,
    shortDesc:
      lang === 'en'
        ? 'Provincial Referral: Complete specialists, Hemodialysis, NICU/PICU, OR, Lab/Radiology & Accounting.'
        : 'Rujukan Provinsi: Spesialis lengkap, Hemodialisa, NICU/PICU, IBS, Lab/Radiologi & Akuntansi RS.',
    detailDesc:
      lang === 'en'
        ? 'Complete provincial referral services: 24h ER, Inpatient, ICU, NICU/PICU, Hemodialysis, Operating Room (IBS), Maternity, Medical Rehab, Lab/Radiology, BDRS, Mortuary, IPSRS, Quality/PPI, Training, SISRUTE & Hospital Accounting.'
        : 'Layanan rujukan provinsi lengkap: IGD, Ranap, ICU, NICU/PICU, Hemodialisa, IBS, Kebidanan, Rehab Medik, Lab/Radiologi, BDRS, Kamar Jenazah, IPSRS, Mutu/PPI, Diklat, SISRUTE & Akuntansi RS.',
    accentClass: 'bg-blue-600 text-white',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    borderClass: 'border-blue-500 ring-2 ring-blue-100',
    includedTags:
      lang === 'en'
        ? ['24h ER & Inpatient', 'Hemodialysis', 'NICU/PICU & OR', 'Lab & RIS-PACS', 'Hospital Accounting']
        : ['IGD 24 Jam & Ranap', 'Hemodialisa', 'NICU/PICU & IBS', 'Lab & RIS-PACS', 'Akuntansi RS'],
  },
  {
    id: 'type-c',
    label: lang === 'en' ? 'Type C Hospital' : 'RS Tipe C',
    bedCapacity: lang === 'en' ? '100 – 200 Beds' : '100 – 200 TT',
    activeModules: lang === 'en' ? '38 / 44 Active Modules' : '38 / 44 Modul Aktif',
    moduleCount: 38,
    totalModules: 44,
    shortDesc:
      lang === 'en'
        ? 'District/City Referral: 4 Core Specialists, 24h ER, Inpatient, OR, ICU/HCU, Maternity & Support.'
        : 'Rujukan Kab/Kota: 4 Spesialis Dasar, IGD 24 Jam, Ranap, IBS, ICU/HCU, Kebidanan & Penunjang.',
    detailDesc:
      lang === 'en'
        ? 'District/City hospital configuration: 24h ER, Outpatient/Inpatient, Operating Room (IBS), ICU/HCU, Maternity, Medical Rehab & Physiotherapy, Mortuary, IPSRS, Quality/PPI, Lab/Radiology, Pharmacy, Nutrition/CSSD, SISRUTE & INA-CBG.'
        : 'Modul RS Kab/Kota: IGD 24 Jam, Rajal/Ranap, IBS, ICU/HCU, Kebidanan, Rehab Medik & Fisioterapi, Kamar Jenazah, IPSRS, Mutu/PPI, Lab/Radiologi, Farmasi, Gizi/CSSD, SISRUTE & INA-CBG.',
    accentClass: 'bg-teal-600 text-white',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
    borderClass: 'border-teal-500 ring-2 ring-teal-100',
    includedTags:
      lang === 'en'
        ? ['4 Core Specialists', 'ICU/HCU & OR', 'Maternity & Rehab', 'Nutrition/CSSD', 'SISRUTE & INA-CBG']
        : ['4 Spesialis Dasar', 'ICU/HCU & IBS', 'Kebidanan & Rehab', 'Gizi/CSSD', 'SISRUTE & INA-CBG'],
  },
  {
    id: 'type-d',
    label: lang === 'en' ? 'Type D Hospital' : 'RS Tipe D',
    bedCapacity: lang === 'en' ? '50 – 100 Beds' : '50 – 100 TT',
    activeModules: lang === 'en' ? '29 / 44 Active Modules' : '29 / 44 Modul Aktif',
    moduleCount: 29,
    totalModules: 44,
    shortDesc:
      lang === 'en'
        ? 'Class D General Hospital: Outpatient, 24h ER, Inpatient, Maternity/VK, Basic Lab, Pharmacy & BPJS Claims.'
        : 'RS Umum Kelas D: Rajal, IGD 24 Jam, Ranap, Kebidanan/VK, Lab Dasar, Farmasi & Klaim BPJS.',
    detailDesc:
      lang === 'en'
        ? 'Focused Class D suite: Registration, EMR/SOAP, Outpatient, ER & Triage, Inpatient & Census, Maternity/Partograph, Basic Lab, Pharmacy, IPSRS, Quality/PPI, SISRUTE, Ambulance, Cashier & BPJS Claims.'
        : 'Fokus RS Kelas D: Pendaftaran, RME/SOAP, Rajal, IGD & Triase, Rawat Inap & Sensus, Kebidanan/Partograf, Lab Dasar, Farmasi, IPSRS, Mutu/PPI, SISRUTE, Ambulans, Kasir & Klaim BPJS.',
    accentClass: 'bg-amber-600 text-white',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    borderClass: 'border-amber-500 ring-2 ring-amber-100',
    includedTags:
      lang === 'en'
        ? ['EMR/SOAP & Triage', 'Inpatient Census', 'Maternity/Partograph', 'Basic Lab & Pharmacy', 'BPJS Claims']
        : ['RME/SOAP & Triase', 'Sensus Ranap', 'Kebidanan/Partograf', 'Lab Dasar & Farmasi', 'Klaim BPJS'],
  },
  {
    id: 'type-d-pratama',
    label: lang === 'en' ? 'Type D Pratama' : 'RS Tipe D Pratama',
    bedCapacity: lang === 'en' ? '10 – 50 Beds' : '10 – 50 TT',
    activeModules: lang === 'en' ? '23 / 44 Active Modules' : '23 / 44 Modul Aktif',
    moduleCount: 23,
    totalModules: 44,
    shortDesc:
      lang === 'en'
        ? 'Pratama / Frontier Hospital: Essential Outpatient, 24h ER, Basic Inpatient, Maternity, Lab & SISRUTE.'
        : 'RS Pratama / Perbatasan: Alur esensial Rajal, IGD 24 Jam, Ranap Dasar, Kebidanan, Lab & SISRUTE.',
    detailDesc:
      lang === 'en'
        ? 'Streamlined Pratama configuration: Registration, Simplified EMR, Outpatient, 24h ER, Basic Inpatient, Maternity/Partograph, Basic Lab, E-Prescription/Pharmacy, SISRUTE/Telemedicine, Ambulance & Cashier.'
        : 'Konfigurasi ringkas RS Pratama: Pendaftaran, RME Ringkas, Rawat Jalan, IGD 24 Jam, Rawat Inap Dasar, Kebidanan/Partograf, Lab Dasar, Resep/Apotek, SISRUTE/Telemedisin, Ambulans & Kasir.',
    accentClass: 'bg-emerald-600 text-white',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    borderClass: 'border-emerald-500 ring-2 ring-emerald-100',
    includedTags:
      lang === 'en'
        ? ['Simplified EMR', '24h ER & Outpatient', 'Basic Inpatient', 'Pharmacy & Cashier', 'SISRUTE/Telemedicine']
        : ['RME Ringkas', 'IGD 24 Jam & Rajal', 'Ranap Dasar', 'Apotek & Kasir', 'SISRUTE/Telemedisin'],
  },
];

export const getMedikaHisCoreModules = (lang: Language) =>
  lang === 'en'
    ? [
        {
          id: 'reg',
          title: 'Registration & APM Kiosk',
          desc: 'Counter queues, Polyclinic & JKN Mobile check-in',
        },
        {
          id: 'rme',
          title: 'Electronic Medical Record',
          desc: 'SOAP, CPPT, ICD-10 & Clinical Pathways',
        },
        {
          id: 'rajal-igd',
          title: 'Outpatient & 24h ER',
          desc: 'Specialist Polyclinics & ESI Triage P1–P4',
        },
        {
          id: 'ranap',
          title: 'Inpatient, ICU & OR',
          desc: 'Bed floorplans, live BOR & Operating Room',
        },
        {
          id: 'farmasi',
          title: 'Pharmacy & Multi-Depot',
          desc: 'E-Prescriptions, clinical review & stock opname',
        },
        {
          id: 'penunjang',
          title: 'Lab (LIS) & Radiology',
          desc: 'Integrated orders, validation & PACS DICOM',
        },
        {
          id: 'billing',
          title: 'Cashier, Billing & INA-CBG',
          desc: 'Casemix workflow & BPJS VClaim bridging',
        },
        {
          id: 'akuntansi',
          title: 'Hospital Accounting & Quality',
          desc: 'Double-entry journal, Blood Bank (BDRS) & PPI',
        },
      ]
    : [
        {
          id: 'reg',
          title: 'Pendaftaran & Kiosk APM',
          desc: 'Antrean Loket, Poli & JKN',
        },
        {
          id: 'rme',
          title: 'Rekam Medis Elektronik',
          desc: 'SOAP, CPPT, ICD-10 & Pathway',
        },
        {
          id: 'rajal-igd',
          title: 'Rawat Jalan & IGD 24 Jam',
          desc: 'Poliklinik Spesialis & Triase P1–P4',
        },
        {
          id: 'ranap',
          title: 'Rawat Inap, ICU & IBS',
          desc: 'Denah Bed, BOR & Kamar Bedah',
        },
        {
          id: 'farmasi',
          title: 'Farmasi & Multi-Depo',
          desc: 'E-Resep, Telaah & Stok Opname',
        },
        {
          id: 'penunjang',
          title: 'Lab (LIS) & Radiologi',
          desc: 'Order, Validasi & PACS DICOM',
        },
        {
          id: 'billing',
          title: 'Kasir, Billing & INA-CBG',
          desc: 'Casemix & Bridging BPJS VClaim',
        },
        {
          id: 'akuntansi',
          title: 'Akuntansi RS & Mutu',
          desc: 'Jurnal Double-Entry, BDRS & PPI',
        },
      ];

export const getMedikaHisHighlights = (lang: Language) =>
  lang === 'en'
    ? [
        {
          badge: 'Clinical Pathway & KARS Quality',
          title: 'Clinical Pathway & LOS Control',
          desc: 'Daily physician pathway adherence tracking, variance deviation alerts, and INA-CBG claim efficiency monitoring.',
        },
        {
          badge: 'Emergency Department (ER)',
          title: '24h ER & ESI Triage (P1–P4)',
          desc: 'Rapid emergency documentation, vital signs/GCS scoring, cito bed allocation, and SPGDT ambulance dispatch.',
        },
        {
          badge: 'Hospital Pharmacy & Dispensary',
          title: 'Multi-Depot Pharmacy & E-Rx',
          desc: 'E-Prescription queue, 7-right pharmacist clinical verification, compounded/non-compounded meds, and stock opname.',
        },
        {
          badge: 'Medical Support (LIS & RIS-PACS)',
          title: 'Laboratory (LIS) & Radiology PACS',
          desc: 'Integrated lab & radiology ordering, analyst result validation, and specialist radiologist reporting (Sp.Rad).',
        },
      ]
    : [
        {
          badge: 'Clinical Pathway & Mutu KARS',
          title: 'Clinical Pathway & Kendali LOS',
          desc: 'Monitoring kepatuhan alur harian DPJP, deviasi variansi & efisiensi klaim INA-CBG.',
        },
        {
          badge: 'Instalasi Gawat Darurat (IGD)',
          title: 'IGD 24 Jam & Triase ESI (P1–P4)',
          desc: 'Pencatatan kegawatdaruratan cepat, tanda vital/GCS, bed cito, & SPGDT Ambulans.',
        },
        {
          badge: 'Instalasi Farmasi & Apotek RS',
          title: 'Farmasi Multi-Depo & E-Resep',
          desc: 'Antrean E-Resep, telaah klinis 7 benar apoteker, racikan/non-racikan & stok opname.',
        },
        {
          badge: 'Penunjang Medis (LIS & RIS-PACS)',
          title: 'Laboratorium (LIS) & Radiologi PACS',
          desc: 'Order lab/radiologi terintegrasi, validasi hasil analis & ekspertise radiologi Sp.Rad.',
        },
      ];

export const getMedikaHisFlyers = (lang: Language) => [
  {
    id: 'overview',
    image: MEDIKAHIS_FLYERS.overview,
    tag: lang === 'en' ? 'Official E-Catalog Product' : 'Produk E-Katalog Resmi',
    title:
      lang === 'en'
        ? 'Executive Dashboard & Real-Time BOR (Web & Mobile)'
        : 'Dashboard Eksekutif & Monitoring BOR (Web & Mobile)',
    desc:
      lang === 'en'
        ? 'Responsive real-time web and mobile hospital management system integrated with SATUSEHAT Kemenkes and BPJS Kesehatan.'
        : 'Aplikasi web & mobile real-time responsif yang terintegrasi dengan SATUSEHAT Kemenkes dan BPJS Kesehatan.',
  },
  {
    id: 'classification',
    image: MEDIKAHIS_FLYERS.classification,
    tag: lang === 'en' ? 'Hospital Type Presets' : 'Klasifikasi Kemenkes RI',
    title:
      lang === 'en'
        ? 'One SIMRS for Type A, B, C, D & D Pratama Hospitals'
        : 'Satu SIMRS untuk RS Tipe A, B, C, D & D Pratama',
    desc:
      lang === 'en'
        ? 'Automatic module presets matching Ministry of Health hospital classifications with flexible per-hospital customization.'
        : 'Preset modul otomatis sesuai kelas rumah sakit — arsitektur khusus operasional rumah sakit yang fleksibel.',
  },
  {
    id: 'modules',
    image: MEDIKAHIS_FLYERS.modules,
    tag: lang === 'en' ? 'Live Application UI' : 'Tampilan Real Aplikasi',
    title:
      lang === 'en'
        ? 'Clinical, Medical Support & Financial Modules'
        : 'Modul Klinis, Penunjang & Keuangan Real',
    desc:
      lang === 'en'
        ? 'Clinical Pathway & LOS control, 24h ER ESI Triage (P1–P4), Multi-Depot Pharmacy & E-Rx, plus LIS & RIS-PACS integration.'
        : 'Clinical Pathway & Kendali LOS, IGD 24 Jam & Triase ESI (P1–P4), Farmasi Multi-Depo & E-Resep, serta LIS & RIS-PACS.',
  },
];

export const getMedikaEnviroStages = (lang: Language) =>
  lang === 'en'
    ? [
        {
          step: '01',
          title: 'Registration',
          desc: 'Client intake, sample classification, bottle & volume logging, TAT deadline assignment, and payment status tracking.',
        },
        {
          step: '02',
          title: 'Preparation',
          desc: 'Receiving condition checks, preservation logging (e.g. HNO₃), temperature verification, and sample readiness screening.',
        },
        {
          step: '03',
          title: 'Analysis',
          desc: 'Structured entry of test results per SNI, Electrometry, and Spectrophotometry methods against regulatory limits.',
        },
        {
          step: '04',
          title: 'Validation',
          desc: 'Technical review and anomaly flagging for parameters exceeding maximum allowable environmental thresholds.',
        },
        {
          step: '05',
          title: 'Authentication',
          desc: 'Supervisor and Lab Head sign-off queue with traceable digital approval timestamps before release.',
        },
        {
          step: '06',
          title: 'Print Report',
          desc: 'Clean, standardized Test Result Certificate (LHU) ready to print, archive, or deliver digitally to clients.',
        },
      ]
    : [
        {
          step: '01',
          title: 'Registrasi',
          desc: 'Pendaftaran sampel pelanggan, klasifikasi jenis uji, pencatatan botol & volume, target TAT, serta status pembayaran.',
        },
        {
          step: '02',
          title: 'Preparasi',
          desc: 'Pemeriksaan kondisi sampel terima, suhu penerimaan, bahan pengawet (mis. HNO₃), dan kelayakan uji (TMS/Memenuhi Syarat).',
        },
        {
          step: '03',
          title: 'Analisis',
          desc: 'Input hasil pengujian parameter sesuai metode SNI, Elektrometri, dan Spektrofotometri terhadap batas maksimum.',
        },
        {
          step: '04',
          title: 'Validasi',
          desc: 'Verifikasi teknis hasil uji dan penandaan otomatis parameter yang melewati ambang batas baku mutu.',
        },
        {
          step: '05',
          title: 'Autentikasi',
          desc: 'Antrean pengesahan berjenjang oleh penyelia & kepala laboratorium lengkap dengan jejak audit digital.',
        },
        {
          step: '06',
          title: 'Print Hasil',
          desc: 'Penerbitan Laporan Hasil Uji (LHU) resmi berformat rapi siap cetak maupun distribusi digital ke pelanggan.',
        },
      ];

export const getMedikaEnviroSampleTypes = (lang: Language) =>
  lang === 'en'
    ? [
        { id: 'air-minum', name: 'Drinking Water', example: 'PDAM / Bottled Water Intake', tat: '10 Days' },
        { id: 'air-limbah', name: 'Wastewater', example: 'Industrial Effluent & IPAL', tat: '10 Days' },
        { id: 'air-sungai', name: 'River / Surface Water', example: 'Environmental Agency (DLH) Monitoring', tat: '10 Days' },
        { id: 'air-tanah', name: 'Groundwater', example: 'Borehole & Production Wells', tat: '10 Days' },
        { id: 'air-kolam', name: 'Swimming Pool Water', example: 'Hotel & Hospitality Hygiene', tat: '10 Days' },
        { id: 'pangan', name: 'Food & Beverage', example: 'Quality & Safety Lab Testing', tat: '10 Days' },
      ]
    : [
        { id: 'air-minum', name: 'Air Minum', example: 'PDAM Tirta Sejahtera / Intake', tat: '10 Hari' },
        { id: 'air-limbah', name: 'Air Limbah', example: 'Limbah Industri & IPAL', tat: '10 Hari' },
        { id: 'air-sungai', name: 'Air Sungai', example: 'Pemantauan DLH & Badan Air', tat: '10 Hari' },
        { id: 'air-tanah', name: 'Air Tanah', example: 'Sumur Bor & Air Baku Industri', tat: '10 Hari' },
        { id: 'air-kolam', name: 'Air Kolam', example: 'Kolam Renang Hotel & Fasilitas Publik', tat: '10 Hari' },
        { id: 'pangan', name: 'Pangan & Minuman', example: 'Uji Keamanan & Mutu Produk Pangan', tat: '10 Hari' },
      ];

export const getMedikaEnviroParameters = (lang: Language) =>
  lang === 'en'
    ? [
        { parameter: 'Odor', method: 'SNI 01-3554-2006', unit: '-', limit: 'Odorless', inputType: 'Select' },
        { parameter: 'Total Dissolved Solids (TDS)', method: 'Electrometry', unit: 'mg/L', limit: '< 300', inputType: 'Numeric' },
        { parameter: 'Turbidity', method: 'Spectrophotometry', unit: 'NTU', limit: '< 3', inputType: 'Numeric' },
        { parameter: 'Temperature', method: 'Electrometry', unit: '°C', limit: 'Ambient ± 3', inputType: 'Numeric' },
        { parameter: 'Color', method: 'Spectrophotometry', unit: 'TCU', limit: '10', inputType: 'Numeric' },
      ]
    : [
        { parameter: 'Bau', method: 'SNI 01-3554-2006', unit: '-', limit: 'Tidak Berbau', inputType: 'Pilihan' },
        { parameter: 'Zat Padat Terlarut', method: 'Elektrometri', unit: 'mg/L', limit: '< 300', inputType: 'Angka' },
        { parameter: 'Kekeruhan', method: 'Spektrofotometri', unit: 'NTU', limit: '< 3', inputType: 'Angka' },
        { parameter: 'Suhu', method: 'Elektrometri', unit: '°C', limit: 'Suhu Udara ± 3', inputType: 'Angka' },
        { parameter: 'Warna', method: 'Spektrofotometri', unit: 'TCU', limit: '10', inputType: 'Angka' },
      ];

export const getMedikaEnviroScreens = (lang: Language) => [
  {
    id: 'dashboard',
    image: MEDIKAENVIRO_SCREENS.dashboard,
    tag: lang === 'en' ? 'Registration & Monitoring' : 'Registrasi & Monitoring TAT',
    title:
      lang === 'en'
        ? 'Sample Registration Dashboard & TAT Tracking'
        : 'Dashboard Registrasi Sampel & Monitoring TAT',
    desc:
      lang === 'en'
        ? 'Real-time summary of Total Samples, Active Preparation, Active Testing, Pending Authentication, and Overdue TAT alerts across drinking water, wastewater, river, groundwater, pool, and food samples.'
        : 'Ringkasan real-time Total Sampel, Preparasi Aktif, Pengujian Aktif, Menunggu Autentikasi, dan Melewati Batas Waktu (TAT) untuk sampel air minum, limbah, sungai, tanah, kolam, hingga pangan.',
  },
  {
    id: 'analysis',
    image: MEDIKAENVIRO_SCREENS.analysis,
    tag: lang === 'en' ? 'Testing & Parameter Input' : 'Detail Sampel & Input Hasil',
    title:
      lang === 'en'
        ? 'Sample Detail & SNI Parameter Result Entry'
        : 'Detail Informasi Sampel & Input Parameter Uji SNI',
    desc:
      lang === 'en'
        ? 'Complete chain-of-custody metadata (sampling location, bottle count, volume, temperature, preservative HNO₃) paired with structured parameter testing rows (SNI, Electrometry, Spectrophotometry) and regulatory max limits.'
        : 'Metadata chain-of-custody lengkap (lokasi sampling, jumlah botol, volume, suhu terima, pengawet HNO₃) yang terhubung dengan tabel input hasil uji (SNI, Elektrometri, Spektrofotometri) beserta batas maksimum.',
  },
];

export const getHealthcareSolutions = (lang: Language): HealthcareSolution[] =>
  lang === 'en'
    ? [
        {
          id: 'his',
          name: 'Hospital Information System (HIS) — MedikaHIS',
          shortName: 'MedikaHIS',
          category: 'core',
          badge: 'FLAGSHIP PRODUCT',
          logo: MEDIKAHIS_LOGO,
          logoAlt: 'MedikaHIS Hospital Information System Logo',
          dedicatedPage: 'medikahis',
          tagline: 'Integrated Real-Time SIMRS for Type A, B, C, D & D Pratama Hospitals',
          description:
            'Official e-catalog Hospital Management Information System (Web & Mobile) featuring automatic Ministry of Health module presets (23–43/44 modules), SATUSEHAT FHIR R4, BPJS VClaim, Antrol JKN, and STARKES readiness.',
          detailedScope: [
            'Hospital Type Mode Presets: Type A, B, C, D & D Pratama (Kemenkes RI)',
            'Registration, APM Kiosk, Queue Management & JKN Mobile Check-in',
            'Electronic Medical Record (EMR): SOAP, CPPT, ICD-10 & Clinical Pathway',
            '24h ER with ESI Triage (P1–P4), Outpatient, Inpatient, ICU & OR (IBS)',
            'Multi-Depot Pharmacy, E-Prescription & Clinical Verification',
            'Integrated Lab (LIS), Radiology (RIS-PACS DICOM) & Blood Bank (BDRS)',
            'Cashier, Billing, Casemix INA-CBG, Double-Entry Accounting & PPI',
          ],
          keyBenefits: [
            'Automatic module configuration matching your hospital classification',
            'Compliant with Permenkes No. 24/2022 (EMR) & STARKES accreditation',
            'Native bridging with SATUSEHAT FHIR R4 & BPJS VClaim / Antrol JKN',
            'Responsive Web & Mobile real-time BOR and executive dashboards',
          ],
          interfaceProtocols: ['SATUSEHAT FHIR R4', 'BPJS VClaim / Antrol', 'INA-CBG', 'SISRUTE', 'DICOM / HL7'],
          customizable: true,
        },
        {
          id: 'medikalab',
          name: 'Laboratory Information System (LIS) — MedikaLAB',
          shortName: 'MedikaLAB LIS',
          category: 'lab',
          badge: 'FLAGSHIP PRODUCT',
          logo: MEDIKALAB_LOGO,
          logoAlt: 'MedikaLAB Laboratory Information System Logo',
          dedicatedPage: 'medikalab',
          tagline: 'Laboratory Workflow Digitalization & Analyzer Integration',
          description:
            'Laboratory Information System designed to streamline examination processes, specimen tracking, analyzer interfacing, data management, and result reporting tailored to your implementation.',
          detailedScope: [
            'Pre-Analytical: Registration, test billing & specimen barcode printing',
            'Analytical: Automated work orders to analyzers & result capture',
            'Post-Analytical: Analyst verification, Sp.PK validation & auto-release',
            'Turnaround Time (TAT) tracking from sampling to published report',
            'Formatted PDF result sheets with QR Code authenticity verification',
            'Critical Value Alerts sent directly to clinical care units',
            'Internal Quality Control monitoring (Westgard Rules)',
          ],
          keyBenefits: [
            'Eliminates manual transcription errors on laboratory results',
            'Significantly accelerates laboratory report turnaround times',
            'End-to-end specimen traceability from collection to archiving',
            'Compatible with major diagnostic laboratory analyzers',
          ],
          interfaceProtocols: ['ASTM E1381 / E1394', 'HL7 v2.x', 'RS-232 Serial', 'TCP/IP Socket'],
          customizable: true,
        },
        {
          id: 'medikaenviro',
          name: 'Environmental Chemistry Module — MedikaEnviro',
          shortName: 'MedikaEnviro',
          category: 'lab',
          badge: 'NEW MODULE',
          logo: MEDIKAENVIRO_LOGO,
          logoAlt: 'MedikaEnviro Environmental Chemistry Logo',
          dedicatedPage: 'medikaenviro',
          tagline: 'End-to-End Environmental & Water Quality Lab Testing System',
          description:
            'Specialized environmental chemistry module managing drinking water, wastewater, river, groundwater, swimming pool, and food testing from registration through SNI parameter analysis, authentication, and LHU reporting.',
          detailedScope: [
            '6-Stage Workflow: Registration, Preparation, Analysis, Validation, Authentication & Print',
            'Sample Intake: Drinking water, wastewater, river, groundwater, pool & food',
            'Chain-of-Custody Metadata: Bottle count, volume, temperature & preservative (HNO₃)',
            'TAT Monitoring: Automated alerts for overdue turnaround times (e.g. 10-day SLA)',
            'Standardized Methods: SNI, Electrometry & Spectrophotometry parameter templates',
            'Non-Conformity Tracking: Unqualified sample (TMS) & payment status filtering',
          ],
          keyBenefits: [
            'Ensures full traceability from field sampling to signed test certificates (LHU)',
            'Flags parameters exceeding environmental quality thresholds automatically',
            'Built directly on the MedikaLAB platform for unified laboratory operations',
          ],
          interfaceProtocols: ['SNI 01-3554-2006', 'Electrometry', 'Spectrophotometry', 'Digital LHU PDF'],
          customizable: true,
        },
        {
          id: 'ris',
          name: 'Radiology Information System (RIS)',
          shortName: 'RIS System',
          category: 'clinical',
          tagline: 'Radiology Workflow & Diagnostic Reporting Management',
          description:
            'Radiology information solution supporting workflow coordination, modality scheduling, radiographer assignment, and structured specialist radiologist reporting.',
          detailedScope: [
            'Scheduling & ordering for X-Ray, CT, MRI & Ultrasound exams',
            'Modality queue management & Modality Worklist (MWL)',
            'Radiographer procedure logs & contrast/consumable tracking',
            'Structured radiologist expertise reporting templates',
            'Direct report delivery into patient Electronic Medical Records',
          ],
          keyBenefits: [
            'Eliminates scheduling overlaps across imaging modalities',
            'Standardizes radiology expertise report formats',
            'Links prior imaging history for longitudinal clinical comparison',
          ],
          customizable: true,
        },
        {
          id: 'emr',
          name: 'Electronic Medical Record (EMR/EHR)',
          shortName: 'EMR / Medical Record',
          category: 'clinical',
          tagline: 'Secure & Structured Digital Patient Clinical Documentation',
          description:
            'Electronic Medical Record solution supporting digital patient documentation, medical data confidentiality, and seamless continuity of clinical information.',
          detailedScope: [
            'SOAP clinical notes (Subjective, Objective, Assessment, Plan)',
            'Allergy history, ICD-10 diagnosis, ICD-9-CM procedures & medications',
            'E-Signatures & role-based access control (RBAC) for medical staff',
            'Discharge summaries & integrated longitudinal disease timeline',
            'Comprehensive audit trail for regulatory data privacy compliance',
          ],
          keyBenefits: [
            'Retrieves complete patient medical history within seconds',
            'Eliminates risk of lost or damaged physical record folders',
            'Enhances patient safety with allergy & contraindication alerts',
          ],
          customizable: true,
        },
        {
          id: 'pacs',
          name: 'PACS Integration',
          shortName: 'PACS Bridging',
          category: 'integration',
          tagline: 'Picture Archiving and Communication System Integration',
          description:
            'Seamless integration with Picture Archiving and Communication Systems to connect DICOM medical imaging directly with EMR and RIS.',
          detailedScope: [
            'Bridges physician workstations with central DICOM storage servers',
            'One-click medical image viewing inside patient EMR summaries',
            'Lightweight browser-based Web DICOM Viewer support',
            'Patient metadata synchronization across HIS, RIS & PACS',
          ],
          keyBenefits: [
            'Clinicians view X-ray/CT images directly during consultations',
            'Reduces conventional X-ray film printing expenses',
            'Centralized high-resolution medical imaging access',
          ],
          customizable: true,
        },
        {
          id: 'device-integration',
          name: 'Medical Device & Analyzer Integration',
          shortName: 'Analyzer Interfacing',
          category: 'integration',
          badge: 'TECHNICAL SPECIALTY',
          tagline: 'Direct Connection of Medical & Lab Instruments to Information Systems',
          description:
            'Integration of laboratory instruments, diagnostic analyzers, and medical devices with information systems based on device compatibility and project scope.',
          detailedScope: [
            'Hematology Analyzer Interfacing (3-Diff / 5-Diff)',
            'Clinical Chemistry Analyzer Interfacing',
            'Immunoassay & Hormone Analyzer Interfacing',
            'Urinalysis & Coagulation Device Interfacing',
            'Bi-directional Host Query & unidirectional broadcast modes',
            'Hardware converters (RS-232 to Ethernet / Virtual COM Gateway)',
            'Offline data buffer during temporary network interruptions',
          ],
          keyBenefits: [
            'Automates instrument result transmission within seconds',
            'Zero manual typing errors on laboratory metrics',
            'Cuts analyst administrative workload by up to 60%',
          ],
          interfaceProtocols: ['ASTM 1381/1394', 'HL7 v2.x', 'Serial RS-232', 'Ethernet TCP/IP', 'Proprietary Protocols'],
          customizable: true,
        },
        {
          id: 'interoperability',
          name: 'Healthcare Interoperability & Bridging',
          shortName: 'Data Bridging',
          category: 'integration',
          tagline: 'Standardized Data Exchange Across Healthcare Systems',
          description:
            'Integration and data exchange across healthcare ecosystems using relevant APIs and interoperability standards tailored to regulatory requirements.',
          detailedScope: [
            'BPJS Kesehatan Bridging (VClaim, Online Queue / Antrol, P-Care)',
            'HL7 FHIR standardization for the SATUSEHAT ecosystem',
            'Integrated Referral System (SISRUTE) bridging',
            'Bank payment & partner payment gateway API integration',
            'External reference laboratory data bridging',
          ],
          keyBenefits: [
            'Full compliance with national health reporting standards',
            'Smooth medical data exchange across branches and partners',
            'End-to-end encrypted data transmission',
          ],
          customizable: true,
        },
        {
          id: 'analytics',
          name: 'Healthcare Dashboard & Analytics',
          shortName: 'Healthcare Analytics',
          category: 'analytics',
          tagline: 'Operational Visualization & Data-Driven Executive Insights',
          description:
            'Executive dashboards and analytics empowering hospital directors and healthcare managers with real-time operational monitoring and evidence-based decisions.',
          detailedScope: [
            'Executive Overview: Outpatient, inpatient visits & revenue trends',
            'Pharmacy prescription & lab result Turnaround Time (TAT) tracking',
            'BOR (Bed Occupancy Rate), LOS (Length of Stay) & BTO analytics',
            'Top 10 diagnosis distribution tracking',
            'Medical equipment utilization & connectivity status dashboards',
          ],
          keyBenefits: [
            'Real-time data-driven decisions instead of guesswork',
            'Rapid identification of patient queue bottlenecks',
            'Transparent operational performance across all hospital units',
          ],
          customizable: true,
        },
      ]
    : [
        {
          id: 'his',
          name: 'Hospital Information System (HIS) — MedikaHIS',
          shortName: 'MedikaHIS',
          category: 'core',
          badge: 'PRODUK FOKUS',
          logo: MEDIKAHIS_LOGO,
          logoAlt: 'Logo MedikaHIS Hospital Information System',
          dedicatedPage: 'medikahis',
          tagline: 'SIMRS Terintegrasi Real-Time untuk RS Tipe A, B, C, D & D Pratama',
          description:
            'Sistem Informasi Manajemen Rumah Sakit (Web & Mobile) produk e-katalog resmi dengan preset modul otomatis sesuai klasifikasi Kemenkes RI (23–43/44 modul), terintegrasi SATUSEHAT FHIR R4, BPJS VClaim, Antrol JKN & siap akreditasi STARKES.',
          detailedScope: [
            'Preset Mode Tipe RS: Tipe A, B, C, D & D Pratama (Kemenkes RI)',
            'Pendaftaran, Kiosk APM, Antrean Loket, Poli & JKN Mobile',
            'Rekam Medis Elektronik (RME): SOAP, CPPT, ICD-10 & Clinical Pathway',
            'IGD 24 Jam & Triase ESI (P1–P4), Rawat Jalan, Ranap, ICU & IBS',
            'Farmasi Multi-Depo, E-Resep, Telaah Klinis 7 Benar & Stok Opname',
            'Penunjang Medis Lab (LIS), Radiologi PACS DICOM & BDRS',
            'Kasir, Billing, INA-CBG, Akuntansi Double-Entry & Mutu/PPI',
          ],
          keyBenefits: [
            'Preset modul otomatis sesuai kelas rumah sakit Anda',
            'Sesuai Permenkes No. 24/2022 (RME) & siap akreditasi STARKES',
            'Bridging native SATUSEHAT FHIR R4, BPJS VClaim & Antrol JKN',
            'Dashboard eksekutif & monitoring BOR real-time (Web & Mobile)',
          ],
          interfaceProtocols: ['SATUSEHAT FHIR R4', 'BPJS VClaim / Antrol', 'INA-CBG', 'SISRUTE', 'DICOM / HL7'],
          customizable: true,
        },
        {
          id: 'medikalab',
          name: 'Laboratory Information System (LIS) — MedikaLAB',
          shortName: 'MedikaLAB LIS',
          category: 'lab',
          badge: 'PRODUK FOKUS',
          logo: MEDIKALAB_LOGO,
          logoAlt: 'Logo MedikaLAB Laboratory Information System',
          dedicatedPage: 'medikalab',
          tagline: 'Digitalisasi Alur Kerja Pemeriksaan Laboratorium & Integrasi Analyzer',
          description:
            'Sistem informasi laboratorium untuk mendukung pengelolaan proses pemeriksaan, alur kerja laboratorium, pengelolaan data, dan pelaporan hasil sesuai kebutuhan implementasi.',
          detailedScope: [
            'Alur Kerja Pra-Analitik: Registrasi, billing tes & pencetakan barcode spesimen',
            'Alur Kerja Analitik: Pengiriman work order ke analyzer & penangkapan hasil otomatis',
            'Alur Kerja Pasca-Analitik: Verifikasi analis, validasi dokter Sp.PK & auto-release',
            'Turnaround Time (TAT) Tracking dari sampling hingga lembar hasil terbit',
            'Pelaporan Hasil Terformat (PDF dengan QR Code verifikasi keaslian)',
            'Manajemen Nilai Kritis (Critical Value Alert) langsung ke ruang perawatan',
            'Pemantauan Kontrol Kualitas Laboratorium (Internal QC Westgard Rules)',
          ],
          keyBenefits: [
            'Menghilangkan kesalahan transkripsi manual data hasil uji',
            'Mempercepat penerbitan hasil laboratorium secara signifikan',
            'Keterlacakan (traceability) spesimen sejak penarikan hingga arsip',
            'Kompatibel dengan berbagai instrumen laboratorium terkemuka',
          ],
          interfaceProtocols: ['ASTM E1381 / E1394', 'HL7 v2.x', 'RS-232 Serial', 'TCP/IP Socket'],
          customizable: true,
        },
        {
          id: 'medikaenviro',
          name: 'Modul Kimia Lingkungan — MedikaEnviro',
          shortName: 'MedikaEnviro',
          category: 'lab',
          badge: 'MODUL BARU',
          logo: MEDIKAENVIRO_LOGO,
          logoAlt: 'Logo MedikaEnviro Environmental Chemistry',
          dedicatedPage: 'medikaenviro',
          tagline: 'Sistem Pengelolaan Pengujian Sampel Lingkungan, Air & Pangan',
          description:
            'Modul Kimia Lingkungan terpadu untuk mengelola pengujian air minum, air limbah, air sungai, air tanah, air kolam, hingga pangan—mulai dari registrasi, preparasi, analisis parameter SNI, validasi, autentikasi, hingga cetak Laporan Hasil Uji (LHU).',
          detailedScope: [
            'Alur 6 Tahap: Registrasi, Preparasi, Analisis, Validasi, Autentikasi & Print Hasil',
            'Ragam Sampel: Air Minum, Air Limbah, Air Sungai, Air Tanah, Air Kolam & Pangan',
            'Metadata Chain-of-Custody: Botol, volume, suhu terima & pengawet (HNO₃)',
            'Monitoring TAT Otomatis: Peringatan sampel melewati batas waktu penanganan',
            'Template Metode Uji: SNI, Elektrometri & Spektrofotometri sesuai baku mutu',
            'Manajemen Status: Tab Tidak Memenuhi Syarat (TMS) & status pembayaran',
          ],
          keyBenefits: [
            'Keterlacakan penuh dari pengambilan sampel lapangan hingga penerbitan LHU',
            'Deteksi dini hasil pengujian yang melebihi batas maksimum baku mutu',
            'Terintegrasi dalam ekosistem MedikaLAB untuk efisiensi operasional lab',
          ],
          interfaceProtocols: ['SNI 01-3554-2006', 'Elektrometri', 'Spektrofotometri', 'PDF LHU Resmi'],
          customizable: true,
        },
        {
          id: 'ris',
          name: 'Radiology Information System (RIS)',
          shortName: 'RIS System',
          category: 'clinical',
          tagline: 'Manajemen Alur Kerja Layanan dan Pelaporan Radiologi',
          description:
            'Solusi sistem informasi radiologi untuk mendukung pengelolaan workflow, penjadwalan pemeriksaan, alokasi radiografer, dan pembuatan ekspertise hasil pembacaan dokter spesialis radiologi.',
          detailedScope: [
            'Penjadwalan & Registrasi Permintaan Pemeriksaan Radiologi (X-Ray, CT, MRI, USG)',
            'Manajemen Antrean Modalitas & Modality Worklist (MWL)',
            'Pencatatan Tindakan Radiografer & Penggunaan Kontras/BHP',
            'Penyusunan Lembar Ekspertise Dokter Radiolog dengan Template Terstruktur',
            'Penyampaian Hasil Bacaan Langsung ke Rekam Medis Elektronik Pasien',
          ],
          keyBenefits: [
            'Sinkronisasi jadwal pemeriksaan antarmodalitas tanpa tumpang tindih',
            'Standardisasi pelaporan hasil ekspertise radiologi',
            'Integrasi riwayat pencitraan sebelumnya untuk komparasi klinis',
          ],
          customizable: true,
        },
        {
          id: 'emr',
          name: 'Electronic Medical Record (EMR/EHR)',
          shortName: 'EMR / Rekam Medis',
          category: 'clinical',
          tagline: 'Dokumentasi Klinis Pasien Digital yang Aman dan Terstruktur',
          description:
            'Solusi rekam medis elektronik untuk mendukung pengelolaan informasi pasien secara digital, menjamin kerahasiaan data medis, dan mempermudah akses informasi klinis berkesinambungan.',
          detailedScope: [
            'Pencatatan Rekam Medis SOAP (Subjective, Objective, Assessment, Plan)',
            'Riwayat Alergi, Diagnosis ICD-10, Tindakan ICD-9-CM & Riwayat Pengobatan',
            'E-Signatures & Otorisasi Hak Akses Tenaga Medis Sesuai Peran (RBAC)',
            'Resume Medis Pasien Pulang & Riwayat Perjalanan Penyakit Terintegrasi',
            'Audit Trail Komprehensif untuk Kepatuhan Kerahasiaan Data Medis',
          ],
          keyBenefits: [
            'Pencarian riwayat rekam medis pasien dalam hitungan detik',
            'Meniadakan risiko kehilangan atau kerusakan berkas fisik rekam medis',
            'Mendukung keselamatan pasien dengan peringatan kontraindikasi dan alergi',
          ],
          customizable: true,
        },
        {
          id: 'pacs',
          name: 'PACS Integration',
          shortName: 'PACS Bridging',
          category: 'integration',
          tagline: 'Integrasi Picture Archiving and Communication System',
          description:
            'Integrasi dengan Picture Archiving and Communication System untuk mendukung ekosistem informasi pencitraan medis (DICOM) yang terhubung langsung dengan EMR dan RIS.',
          detailedScope: [
            'Penghubung Workstation Dokter dengan Server Penyimpanan Citra DICOM',
            'Pemanggilan Gambar Medis Langsung dari Halaman Resume Rekam Medis Pasien',
            'Dukungan Web DICOM Viewer Ringan Berbasis Peramban',
            'Sinkronisasi Metadata Pasien antara HIS, RIS, dan PACS',
          ],
          keyBenefits: [
            'Dokter dapat melihat citra rontgen/CT-Scan langsung saat memeriksa pasien',
            'Efisiensi biaya pencetakan film rontgen konvensional',
            'Akses gambar medis resolusi tinggi secara terpusat',
          ],
          customizable: true,
        },
        {
          id: 'device-integration',
          name: 'Medical Device & Analyzer Integration',
          shortName: 'Analyzer Interfacing',
          category: 'integration',
          badge: 'SPESIALISASI TEKNIS',
          tagline: 'Koneksi Langsung Instrumen Medis dan Laboratorium ke Sistem Informasi',
          description:
            'Integrasi alat laboratorium, analyzer, dan medical devices dengan sistem informasi terkait sesuai kebutuhan dan kompatibilitas perangkat.',
          detailedScope: [
            'Interfacing Hematology Analyzer (3-Diff / 5-Diff)',
            'Interfacing Clinical Chemistry Analyzer',
            'Interfacing Immunoassay & Hormone Analyzer',
            'Interfacing Urinalysis & Coagulation Devices',
            'Bi-directional Host Query & Single-direction Result Broadcast',
            'Hardware Converter (RS-232 to Ethernet / Virtual COM Gateway)',
            'Buffer Penyimpan Data Offline saat Jaringan Terputus',
          ],
          keyBenefits: [
            'Otomatisasi pengiriman hasil uji instrumen dalam hitungan detik',
            'Nol potensi salah ketik angka hasil laboratorium',
            'Pengurangan beban administrasi analis medis hingga 60%',
          ],
          interfaceProtocols: ['ASTM 1381/1394', 'HL7 v2.x', 'Serial RS-232', 'Ethernet TCP/IP', 'Proprietary Protocols'],
          customizable: true,
        },
        {
          id: 'interoperability',
          name: 'Healthcare Interoperability & Bridging',
          shortName: 'Data Bridging',
          category: 'integration',
          tagline: 'Standarisasi Pertukaran Data Antarsistem Fasilitas Kesehatan',
          description:
            'Integrasi dan pertukaran data antarsistem kesehatan menggunakan interface dan standar yang relevan sesuai kebutuhan proyek dan regulasi.',
          detailedScope: [
            'Bridging Sistem BPJS Kesehatan (VClaim, Antrean Online, P-Care)',
            'Konsep Penyelarasan Standar HL7 FHIR untuk Ekosistem SatuSehat',
            'Integrasi Sistem Rujukan Terpadu (SISRUTE)',
            'Integrasi API Pembayaran Bank & Payment Gateway Rekanan',
            'Bridging Laboratorium Rujukan Eksternal',
          ],
          keyBenefits: [
            'Kepatuhan terhadap standar pelaporan dan regulasi kesehatan',
            'Pertukaran data medis yang mulus antarcabang atau mitra eksternal',
            'Keamanan data transmisi dengan enkripsi end-to-end',
          ],
          customizable: true,
        },
        {
          id: 'analytics',
          name: 'Healthcare Dashboard & Analytics',
          shortName: 'Healthcare Analytics',
          category: 'analytics',
          tagline: 'Visualisasi Data Operasional dan Pengambilan Keputusan Manajerial',
          description:
            'Dashboard dan analitik untuk membantu pemantauan operasional dan pengambilan keputusan berbasis data bagi direksi dan manajemen fasilitas kesehatan.',
          detailedScope: [
            'Executive Overview: Kunjungan rawat jalan, rawat inap, dan tren pendapatan',
            'Monitoring Turnaround Time (TAT) Pelayanan Resep & Hasil Laboratorium',
            'Analisis Bed Occupancy Rate (BOR), LOS (Length of Stay), dan BTO',
            'Pemantauan 10 Besar Diagnosis Penyakit Terbanyak',
            'Dashboard Utilisasi Alat Medis & Status Perangkat',
          ],
          keyBenefits: [
            'Pengambilan keputusan berbasis data real-time, bukan perkiraan',
            'Identifikasi titik hambatan (bottleneck) antrean pasien secara cepat',
            'Transparansi kinerja operasional antar-unit instalasi',
          ],
          customizable: true,
        },
      ];

export const HEALTHCARE_SOLUTIONS = getHealthcareSolutions('id');

export const getCustomSoftwareServices = (lang: Language) =>
  lang === 'en'
    ? [
        {
          name: 'Custom Healthcare Software',
          desc: 'Software systems purpose-built for unique workflows in hospitals, specialty clinics, and reference laboratories.',
        },
        {
          name: 'Web Application Development',
          desc: 'Modern corporate web applications (React, TypeScript, Node.js) that are fast, responsive, and secure across devices.',
        },
        {
          name: 'Mobile Application Development',
          desc: 'iOS and Android apps for patients (online booking, lab results) as well as portable doctor and nurse companions.',
        },
        {
          name: 'Enterprise Application Development',
          desc: 'Business management software, ERP solutions, logistics, and corporate asset management systems.',
        },
        {
          name: 'API Development & Integration',
          desc: 'Standardized RESTful API and GraphQL architectures simplifying integration across internal and external apps.',
        },
        {
          name: 'Middleware Development',
          desc: 'Middleware layers connecting legacy systems with modern platforms without overhauling existing infrastructure.',
        },
        {
          name: 'Cloud-Based Applications',
          desc: 'High-availability cloud applications with microservices architecture, auto-scaling, and strict data isolation.',
        },
        {
          name: 'Dashboard & Data Analytics',
          desc: 'Interactive visualizations, Business Intelligence (BI), and real-time operational KPI reporting.',
        },
        {
          name: 'Workflow Automation',
          desc: 'Digitization and automation of multi-tier approval forms, automated alerts, and elimination of repetitive manual tasks.',
        },
        {
          name: 'UI/UX Design',
          desc: 'User research, wireframing, prototyping, and intuitive interface design crafted for clinicians and business users.',
        },
      ]
    : [
        {
          name: 'Custom Healthcare Software',
          desc: 'Pengembangan sistem perangkat lunak yang dirancang khusus untuk memenuhi alur kerja spesifik rumah sakit, klinik spesialis, atau laboratorium rujukan.',
        },
        {
          name: 'Web Application Development',
          desc: 'Pembangunan aplikasi web korporat berbasis arsitektur modern (React, TypeScript, Node.js) yang cepat, responsif, dan aman di berbagai perangkat.',
        },
        {
          name: 'Mobile Application Development',
          desc: 'Aplikasi mobile iOS dan Android untuk pasien (pendaftaran online, pemantauan hasil lab) maupun aplikasi portabel dokter dan perawat.',
        },
        {
          name: 'Enterprise Application Development',
          desc: 'Solusi perangkat lunak manajemen bisnis, Enterprise Resource Planning (ERP), logistik, dan pengelolaan aset korporasi.',
        },
        {
          name: 'API Development & Integration',
          desc: 'Perancangan arsitektur RESTful API dan GraphQL yang terstandarisasi untuk memudahkan integrasi antar-aplikasi internal maupun eksternal.',
        },
        {
          name: 'Middleware Development',
          desc: 'Pembangunan lapisan penengah untuk menghubungkan sistem legacy dengan sistem modern tanpa perlu merombak seluruh arsitektur yang sudah ada.',
        },
        {
          name: 'Cloud-Based Applications',
          desc: 'Implementasi aplikasi berbasis cloud dengan keandalan tinggi, arsitektur microservices, auto-scaling, dan isolasi lingkungan data.',
        },
        {
          name: 'Dashboard & Data Analytics',
          desc: 'Visualisasi data interaktif, Business Intelligence (BI), dan pelaporan metrik kinerja operasional secara real-time.',
        },
        {
          name: 'Workflow Automation',
          desc: 'Digitalisasi dan otomasi formulir persetujuan bertingkat, notifikasi otomatis, dan eliminasi proses manual yang memakan waktu.',
        },
        {
          name: 'UI/UX Design',
          desc: 'Riset pengalaman pengguna, pembuatan wireframe, prototyping, dan desain antarmuka aplikasi yang intuitif bagi tenaga medis dan profesional.',
        },
      ];

export const CUSTOM_SOFTWARE_SERVICES = getCustomSoftwareServices('id');

export const getWorkingProcess = (lang: Language): WorkingStep[] =>
  lang === 'en'
    ? [
        {
          step: '01',
          title: 'Assessment & Discovery',
          description:
            'Understanding client requirements, pain points, and real operational workflows through in-depth interviews and on-site observation.',
          deliverables: ['User Requirement Specification', 'As-Is Process Mapping'],
        },
        {
          step: '02',
          title: 'Planning & Strategy',
          description:
            'Defining project scope, recommended technical architecture, phased rollout priorities, and execution timeline.',
          deliverables: ['Project Blueprint', 'Architecture & Tech Stack Plan'],
        },
        {
          step: '03',
          title: 'Design & Development',
          description:
            'Designing ergonomic interfaces for medical/business users and writing maintainable clean-architecture code.',
          deliverables: ['Interactive UI/UX Prototypes', 'Production Software Modules'],
        },
        {
          step: '04',
          title: 'Integration & Deployment',
          description:
            'Integrating interfaces with medical devices/analyzers, supporting databases, and deploying to target servers.',
          deliverables: ['Configured Interfacing Bridges', 'Target Server Deployment'],
        },
        {
          step: '05',
          title: 'Testing & Validation',
          description:
            'Ensuring full system stability via User Acceptance Testing (UAT), stress tests, and end-to-end workflow verification.',
          deliverables: ['UAT Sign-Off Documentation', 'Data Transmission Integrity Check'],
        },
        {
          step: '06',
          title: 'Training & Knowledge Transfer',
          description:
            'Empowering medical staff, lab analysts, and IT administrators to operate the new platform independently.',
          deliverables: ['Comprehensive User Manuals', 'Structured Staff Training Sessions'],
        },
        {
          step: '07',
          title: 'Maintenance & Continuous Improvement',
          description:
            'Providing scheduled technical support, performance monitoring, and ongoing feature enhancements under SLA.',
          deliverables: ['Helpdesk & Technical Support', 'Security Patches & Enhancements'],
        },
      ]
    : [
        {
          step: '01',
          title: 'Assessment & Discovery',
          description:
            'Memahami kebutuhan, kendala, dan alur operasional nyata klien melalui wawancara mendalam serta observasi proses kerja di lapangan.',
          deliverables: ['Dokumen Kebutuhan Pengguna (User Requirement)', 'Pemetaan Alur Kerja Eksisting (As-Is Process)'],
        },
        {
          step: '02',
          title: 'Planning & Strategy',
          description:
            'Menyusun ruang lingkup proyek, arsitektur teknis yang direkomendasikan, prioritas implementasi bertahap, dan timeline eksekusi.',
          deliverables: ['Rencana Induk Proyek (Project Blueprint)', 'Estimasi Skala Arsitektur & Teknologi'],
        },
        {
          step: '03',
          title: 'Design & Development',
          description:
            'Merancang antarmuka sistem yang ergonomis bagi pengguna medis/bisnis serta menulis kode perangkat lunak sesuai standar clean code.',
          deliverables: ['Desain Prototipe UI/UX Interaktif', 'Modul Perangkat Lunak Sesuai Spesifikasi'],
        },
        {
          step: '04',
          title: 'Integration & Deployment',
          description:
            'Melakukan integrasi antarmuka ke perangkat medis/analyzer, database pendukung, serta instalasi sistem di lingkungan server.',
          deliverables: ['Konfigurasi Jembatan Interfacing', 'Pemasangan Sistem di Server Target'],
        },
        {
          step: '05',
          title: 'Testing & Validation',
          description:
            'Memastikan seluruh fungsionalitas sistem berjalan stabil melalui User Acceptance Testing (UAT), stress test, dan verifikasi alur kerja.',
          deliverables: ['Berita Acara Pengujian UAT', 'Verifikasi Integritas Alur Transmisi Data'],
        },
        {
          step: '06',
          title: 'Training & Knowledge Transfer',
          description:
            'Mendampingi tenaga medis, analis laboratorium, dan administrator IT dalam mengoperasikan sistem baru secara mandiri.',
          deliverables: ['Buku Panduan Pengguna (User Manual)', 'Sesi Pelatihan Terstruktur untuk Staf'],
        },
        {
          step: '07',
          title: 'Maintenance & Continuous Improvement',
          description:
            'Memberikan dukungan teknis berkala, pemeliharaan performa, dan adaptasi pengembangan lanjutan sesuai kesepakatan layanan.',
          deliverables: ['Helpdesk & Dukungan Teknis', 'Pembaruan Patch & Penyesuaian Fitur'],
        },
      ];

export const WORKING_PROCESS = getWorkingProcess('id');

export const getWhyChooseUs = (lang: Language) =>
  lang === 'en'
    ? [
        {
          title: 'Integrated Solutions',
          desc: 'End-to-end delivery from requirement discovery, software architecture, and lab hardware interfacing to ongoing support.',
        },
        {
          title: 'Technology-Oriented',
          desc: 'Continuously adopting modern tech stacks, modular software design, and the latest industry interfacing standards.',
        },
        {
          title: 'Industry Understanding',
          desc: 'Deep domain insight into hospital governance, pre/analytical/post-analytical lab flows, and clinician workflows.',
        },
        {
          title: 'Flexible & Scalable',
          desc: 'Modular architecture tailored to any facility size—from Type D Pratama & independent clinics to major hospital networks.',
        },
        {
          title: 'Customer-Centric Approach',
          desc: 'Focused on real user comfort (physicians, analysts, nurses, cashiers, executives) with clean, frictionless interfaces.',
        },
        {
          title: 'Young & Professional Team',
          desc: 'Backed by dynamic, communicative software engineers and integration specialists who adapt quickly to change.',
        },
        {
          title: 'Long-Term Partnership',
          desc: 'Committed to acting as a sustainable strategic partner guiding your facility’s digital transformation over the long term.',
        },
      ]
    : [
        {
          title: 'Integrated Solutions',
          desc: 'Layanan terpadu dari konsultasi kebutuhan awal, arsitektur software, integrasi hardware lab, hingga pemeliharaan sistem purna jual.',
        },
        {
          title: 'Technology-Oriented',
          desc: 'Selalu mengadopsi perkembangan stack teknologi modern, modularitas perangkat lunak, dan standar interfacing industri terkini.',
        },
        {
          title: 'Industry Understanding',
          desc: 'Memahami secara mendalam tata kelola rumah sakit, alur pra/analitik/pasca-analitik laboratorium, serta kebutuhan tenaga kesehatan.',
        },
        {
          title: 'Flexible & Scalable',
          desc: 'Solusi perangkat lunak dibangun dengan arsitektur yang dapat disesuaikan dengan skala faskes, dari RS D Pratama & klinik mandiri hingga jejaring RS besar.',
        },
        {
          title: 'Customer-Centric Approach',
          desc: 'Fokus pada kemudahan pengguna nyata (dokter, analis, perawat, kasir, manajemen) dengan antarmuka yang bersih dan bebas hambatan.',
        },
        {
          title: 'Young & Professional Team',
          desc: 'Didukung oleh tim perekayasa perangkat lunak dan spesialis integrasi yang dinamis, komunikatif, dan responsif terhadap perubahan.',
        },
        {
          title: 'Long-Term Partnership',
          desc: 'Berkomitmen menjadi mitra strategis berkelanjutan yang mendampingi transformasi digital faskes Anda dalam jangka panjang.',
        },
      ];

export const WHY_CHOOSE_US = getWhyChooseUs('id');

export const getIndustriesServed = (lang: Language): IndustryItem[] =>
  lang === 'en'
    ? [
        {
          id: 'hospitals',
          name: 'Hospitals (General & Specialty)',
          category: 'healthcare',
          description:
            'Advanced referral healthcare facilities requiring end-to-end systems covering admission, outpatient, inpatient, ICU, ER, pharmacy, billing, and accounting.',
          keyNeeds: ['MedikaHIS SIMRS (Type A–D Pratama)', 'Electronic Medical Record (EMR)', 'BPJS / SATUSEHAT Bridging', 'Executive BOR Dashboard'],
          solutions: ['MedikaHIS', 'EMR/EHR', 'Interoperability Bridging', 'PACS Integration'],
        },
        {
          id: 'clinical-labs',
          name: 'Clinical Laboratories',
          category: 'healthcare',
          description:
            'Laboratories serving outpatient diagnostic exams, periodic check-up packages, and specialist referrals.',
          keyNeeds: ['Automated Reg & Barcoding', 'Analyzer Interfacing', 'Multi-Tier Validation', 'QR-Verified PDF Results'],
          solutions: ['MedikaLAB LIS', 'Analyzer Interfacing', 'Turnaround Time Tracker'],
        },
        {
          id: 'diagnostic-labs',
          name: 'Independent Diagnostic Labs',
          category: 'healthcare',
          description:
            'High-throughput diagnostic centers operating diverse hematology, chemistry, and immunoassay analyzers at scale.',
          keyNeeds: ['Bi-directional Interfacing', 'Internal QC (Westgard)', 'Corporate Partner Bridging', 'Patient Result Portal'],
          solutions: ['MedikaLAB LIS', 'High-throughput Analyzer Interfacing', 'Custom Patient Portal'],
        },
        {
          id: 'clinics',
          name: 'Primary/Main Clinics & Puskesmas',
          category: 'healthcare',
          description:
            'First-level healthcare facilities needing streamlined, easy-to-adopt, and cost-effective digital operations.',
          keyNeeds: ['Streamlined Patient Records', 'Pharmacy Stock Management', 'Simple Regulatory Reporting'],
          solutions: ['Clinic Information System', 'Streamlined EMR', 'P-Care Bridging'],
        },
        {
          id: 'healthcare-groups',
          name: 'Healthcare Groups & Networks',
          category: 'healthcare',
          description:
            'Hospital and laboratory groups requiring consolidated multi-branch data and standardized master catalogs.',
          keyNeeds: ['Centralized Patient Data', 'Standardized Procedure Master', 'Branch Performance Comparison'],
          solutions: ['Multi-branch MedikaHIS/MedikaLAB', 'Data Centralization', 'Executive Analytics'],
        },
        {
          id: 'medical-centers',
          name: 'Medical Centers & MCU Hubs',
          category: 'healthcare',
          description:
            'Facilities focused on mass corporate Medical Check-Ups (MCU) and preventive health screening programs.',
          keyNeeds: ['Configurable MCU Packages', 'Parallel Exam Routing', 'Comprehensive MCU Summary Reports'],
          solutions: ['MCU Workflow Module', 'MedikaLAB LIS', 'RIS Integration'],
        },
        {
          id: 'government',
          name: 'Government Institutions',
          category: 'supporting',
          description:
            'Health offices, regional hospitals, and public agencies modernizing public service systems and unified data governance.',
          keyNeeds: ['Standardized Custom Software', 'Public DB Interoperability', 'Secure IT Infrastructure'],
          solutions: ['Custom Software Development', 'System Integration', 'IT Governance Consulting'],
        },
        {
          id: 'enterprise',
          name: 'Enterprise & Corporations',
          category: 'supporting',
          description:
            'Private enterprises needing internal applications, ERP integration, workflow automation, and executive dashboards.',
          keyNeeds: ['Workflow Automation', 'Integrated Web & Mobile Apps', 'Information Security'],
          solutions: ['Enterprise Application Development', 'API & Middleware', 'Cyber Security Assessment'],
        },
        {
          id: 'energy-mining',
          name: 'Energy & Mining',
          category: 'supporting',
          description:
            'Energy and resource companies requiring tailored operational apps and remote site clinic management systems.',
          keyNeeds: ['Custom Operational Software', 'Site Reporting Apps', 'Remote Site Clinic Management'],
          solutions: ['Custom Remote Software', 'Occupational Health Software', 'Network Setup'],
        },
        {
          id: 'construction',
          name: 'Construction & Commercial Property',
          category: 'supporting',
          description:
            'Property and construction firms needing progress tracking, digital document management, and multi-project reporting.',
          keyNeeds: ['Project Tracking Systems', 'Digital Document Control', 'Multi-Project Reporting'],
          solutions: ['Custom Management Portal', 'Database Integration'],
        },
        {
          id: 'industrial',
          name: 'Manufacturing & Industrial Tech',
          category: 'supporting',
          description:
            'Manufacturers needing IoT device connectivity, sensor data integration, and production line monitoring systems.',
          keyNeeds: ['Device Interfacing', 'Data Collection Middleware', 'Real-Time Dashboards'],
          solutions: ['Industrial Device Interfacing', 'System Integration', 'IT Infrastructure'],
        },
      ]
    : [
        {
          id: 'hospitals',
          name: 'Rumah Sakit (Umum & Khusus)',
          category: 'healthcare',
          description:
            'Fasilitas pelayanan kesehatan rujukan tingkat lanjutan yang membutuhkan sistem informasi menyeluruh dari admisi, poli, IGD, rawat inap, ICU, farmasi, hingga billing & akuntansi.',
          keyNeeds: ['SIMRS MedikaHIS (Tipe A–D Pratama)', 'Rekam Medis Elektronik (EMR)', 'Bridging BPJS / SATUSEHAT', 'Dashboard BOR Direksi'],
          solutions: ['MedikaHIS', 'EMR/EHR', 'Interoperability Bridging', 'PACS Integration'],
        },
        {
          id: 'clinical-labs',
          name: 'Laboratorium Klinik',
          category: 'healthcare',
          description:
            'Laboratorium yang melayani pemeriksaan spesimen klinis rawat jalan, paket check-up berkala, dan rujukan dokter spesialis.',
          keyNeeds: ['Otomasi Registrasi & Barcode', 'Interfacing Mesin Analyzer', 'Validasi Hasil Bertingkat', 'Lembar Hasil PDF Ber-QR'],
          solutions: ['MedikaLAB LIS', 'Analyzer Interfacing', 'Turnaround Time Tracker'],
        },
        {
          id: 'diagnostic-labs',
          name: 'Laboratorium Diagnostik Mandiri',
          category: 'healthcare',
          description:
            'Pusat pengujian diagnostik berkapasitas tinggi dengan variasi alat analyzer hematologi, kimia darah, dan imunologi berskala besar.',
          keyNeeds: ['Interfacing Bi-directional', 'Quality Control (QC) Internal', 'Integrasi Sistem Mitra Perusahaan', 'Portal Pengambilan Hasil Pasien'],
          solutions: ['MedikaLAB LIS', 'High-throughput Analyzer Interfacing', 'Custom Portal Pasien'],
        },
        {
          id: 'clinics',
          name: 'Klinik Pratama & Utama, Puskesmas',
          category: 'healthcare',
          description:
            'Fasilitas kesehatan tingkat pertama yang memerlukan sistem operasional yang efisien, mudah dipelajari, dan terjangkau.',
          keyNeeds: ['Pencatatan Pasien Ringkas', 'Manajemen Obat & Stok Farmasi', 'Pelaporan Sederhana'],
          solutions: ['Klinik Information System', 'Modul EMR Sederhana', 'Bridging P-Care'],
        },
        {
          id: 'healthcare-groups',
          name: 'Healthcare Groups & Jejaring Faskes',
          category: 'healthcare',
          description:
            'Grup pengelola beberapa cabang rumah sakit atau laboratorium yang memerlukan konsolidasi data dan standardisasi sistem antar-cabang.',
          keyNeeds: ['Data Pasien Terpusat', 'Standardisasi Master Data Tindakan', 'Dashboard Perbandingan Kinerja Cabang'],
          solutions: ['Multi-branch MedikaHIS/MedikaLAB', 'Data Centralization', 'Executive Analytics'],
        },
        {
          id: 'medical-centers',
          name: 'Medical Centers & Sentra Check-Up',
          category: 'healthcare',
          description:
            'Fasilitas yang berfokus pada Medical Check Up (MCU) massal bagi korporasi dan skrining kesehatan berkala.',
          keyNeeds: ['Paket MCU Terkonfigurasi', 'Pemeriksaan Paralel (Lab, Rontgen, Fisik)', 'Penerbitan Laporan MCU Komprehensif'],
          solutions: ['MCU Specialized Workflow Module', 'MedikaLAB LIS', 'RIS Integration'],
        },
        {
          id: 'government',
          name: 'Institusi Pemerintahan',
          category: 'supporting',
          description:
            'Dinas kesehatan, rumah sakit daerah, dan instansi publik yang membutuhkan modernisasi sistem pelayanan publik dan tata kelola data terpadu.',
          keyNeeds: ['Custom Software Terstandarisasi', 'Interoperabilitas Basis Data Publik', 'Infrastruktur IT Aman'],
          solutions: ['Custom Software Development', 'System Integration', 'IT Governance Consulting'],
        },
        {
          id: 'enterprise',
          name: 'Enterprise & Korporasi',
          category: 'supporting',
          description:
            'Perusahaan swasta yang memerlukan pengembangan aplikasi internal, integrasi ERP, otomatisasi proses bisnis, dan dashboard eksekutif.',
          keyNeeds: ['Workflow Automation', 'Aplikasi Web & Mobile Terintegrasi', 'Keamanan Informasi'],
          solutions: ['Enterprise Application Development', 'API & Middleware', 'Cyber Security Assessment'],
        },
        {
          id: 'energy-mining',
          name: 'Pertambangan & Energi',
          category: 'supporting',
          description:
            'Perusahaan di industri energi dan sumber daya yang membutuhkan aplikasi operasional khusus serta klinik operasional site remote.',
          keyNeeds: ['Sistem Operasional Khusus', 'Aplikasi Pelaporan Site', 'Klinik Site Remote Management'],
          solutions: ['Custom Remote Software', 'Occupational Health Clinic Software', 'Network Setup'],
        },
        {
          id: 'construction',
          name: 'Konstruksi & Properti Komersial',
          category: 'supporting',
          description:
            'Sektor properti dan konstruksi yang membutuhkan sistem pemantauan progres, manajemen dokumen proyek, dan pelaporan terpusat.',
          keyNeeds: ['Project Tracking System', 'Integrasi Dokumen Digital', 'Pelaporan Multi-proyek'],
          solutions: ['Custom Management Portal', 'Database Integration'],
        },
        {
          id: 'industrial',
          name: 'Teknologi Manufaktur & Industri',
          category: 'supporting',
          description:
            'Industri manufaktur yang membutuhkan konektivitas perangkat IoT, integrasi data sensor, dan sistem pemantauan alur produksi.',
          keyNeeds: ['Device Interfacing', 'Middleware Pengumpulan Data', 'Dashboard Real-Time'],
          solutions: ['Industrial Device Interfacing', 'System Integration', 'IT Infrastructure'],
        },
      ];

export const INDUSTRIES_SERVED = getIndustriesServed('id');

export const getInsightArticles = (lang: Language): InsightArticle[] =>
  lang === 'en'
    ? [
        {
          id: 'rme-satusehat-no-claim-2026',
          title: 'SATUSEHAT EMR & the "No RME, No Claim" Era for Public and Private Hospitals',
          category: 'Government & Regulation',
          readTime: '6 min read',
          date: '2026',
          summary:
            'How Permenkes No. 6/2026 and mandatory real-time FHIR R4 bridging are reshaping claim verification, accredited electronic signatures, and daily clinical documentation across Indonesian hospitals.',
          content: [
            'Indonesia’s hospital digital transformation has moved from voluntary adoption to binding operational policy. With the rollout of SATUSEHAT RME and Permenkes No. 6/2026 updating the SIMRS regulatory framework (replacing Permenkes 82/2013), every hospital—both public RSUD and private networks—must integrate patient records into the national health data ecosystem using HL7 FHIR R4.',
            'Under the "No RME, No Claim" direction jointly reinforced by Kemenkes, BPJS Kesehatan, Kemendagri, and BSSN, digital claim verification increasingly relies on structured Encounter IDs, same-day medical record completion, and certified electronic signatures (TTE) rather than scanned paper attachments.',
            'Modern platforms like MedikaHIS help hospitals stay ahead by embedding automated FHIR resource mapping (ICD-10, ICD-9-CM, lab, radiology, and medication) directly inside the clinician workflow—protecting both STARKES accreditation status and hospital cash flow.',
          ],
        },
        {
          id: 'kris-bpjs-bed-management-2026',
          title: 'Preparing Hospital IT for KRIS BPJS Kesehatan & Real-Time Bed Transparency',
          category: 'Government & Regulation',
          readTime: '5 min read',
          date: '2026',
          summary:
            'Meeting Indonesia’s Standard Inpatient Class (KRIS) requirements demands live bed floorplans, automated BOR dashboards, and tighter Mobile JKN queue synchronization.',
          content: [
            'Implementing Kelas Rawat Inap Standar (KRIS) changes more than physical inpatient rooms—it requires hospital management systems to monitor bed availability, room readiness, and admission queues transparently in real time.',
            'Government regional hospitals (RSUD) and private BPJS partner hospitals alike benefit from live inpatient bed floorplans integrated with Antrol JKN and executive Bed Occupancy Rate (BOR) analytics, reducing manual phone checks between ER triage, admissions, and nursing stations.',
            'With MedikaHIS Type A, B, C, D & D Pratama presets, hospital leadership can track real-time bed capacity from both desktop command centers and mobile devices while keeping referral systems like SISRUTE synchronized.',
          ],
        },
        {
          id: 'private-hospital-value-based-care',
          title: 'Value-Based Healthcare & Clinical Pathways in Modern Private Hospital Groups',
          category: 'Private & Efficiency',
          readTime: '5 min read',
          date: '2026',
          summary:
            'How private hospitals leverage automated Clinical Pathways, LOS tracking, and executive BI dashboards to improve patient outcomes while safeguarding INA-CBG margins.',
          content: [
            'Rising operating costs and stricter payer audits are pushing private hospital groups to adopt Value-Based Healthcare—measuring quality alongside resource efficiency across every episode of care.',
            'Digital Clinical Pathways embedded inside MedikaHIS monitor daily physician adherence against standard protocols, flag length-of-stay (LOS) variances early, and highlight cost drivers before patient discharge.',
            'Combined with multi-depot pharmacy control (7-right clinical review, E-Rx, and live stock opname) and double-entry hospital accounting, private hospitals gain transparent profitability per service unit without compromising patient safety.',
          ],
        },
        {
          id: 'ekatalog-uu-pdp-hospital-security',
          title: 'E-Katalog Modernization, Data Privacy (UU PDP) & Cyber Resilience in Hospitals',
          category: 'Private & Efficiency',
          readTime: '5 min read',
          date: '2026',
          summary:
            'Why public and private hospitals are prioritizing standardized E-Katalog technology, isolated medical VLANs, and strict RBAC audit trails to comply with Indonesia’s PDP Law.',
          content: [
            'Hospital IT modernization—spanning SIMRS, RIS-PACS, servers, and diagnostic hardware—is accelerating through transparent procurement ecosystems such as LKPP’s Health Sector E-Katalog, enabling faster standardization across regional and private facilities.',
            'At the same time, sensitive patient records demand stronger cybersecurity aligned with Indonesia’s Personal Data Protection Law (UU PDP). Closed legacy apps without encryption or granular permissions pose severe legal and operational risks.',
            'Best-practice hospital architectures combine isolated medical VLAN networks, role-based access control (RBAC), comprehensive audit logs, and automated encrypted backups to keep 24/7 clinical operations resilient.',
          ],
        },
        {
          id: 'lis-analyzer-integration-guide',
          title: 'Accelerating Lab TAT with Bi-Directional Analyzer Interfacing (ASTM/HL7)',
          category: 'Interoperability & LIS',
          readTime: '4 min read',
          date: '2026',
          summary:
            'How connecting hematology, chemistry, and immunoassay instruments directly to MedikaLAB LIS eliminates manual typos and slashes clinical turnaround time.',
          content: [
            'In high-volume public and private laboratories handling hundreds of specimens daily, manual transcription slows down ER and inpatient decision-making while introducing human error risks.',
            'Through bi-directional Host Query interfacing over ASTM E1381/E1394 or HL7 v2.x, analyzers automatically read tube barcodes, run the ordered panels, and send numeric results straight into MedikaLAB LIS.',
            'Coupled with Critical Value Alerts, internal Westgard QC checks, and QR-verified digital PDF reports synced back to MedikaHIS EMR, pathologists focus immediately on abnormal findings instead of paperwork.',
          ],
        },
        {
          id: 'smart-hospital-interoperability-pacs',
          title: 'Unifying SIMRS, LIS, RIS-PACS & Mobile Apps into One Smart Hospital Ecosystem',
          category: 'Interoperability & LIS',
          readTime: '5 min read',
          date: '2026',
          summary:
            'Breaking down departmental data silos so physicians review lab trends, DICOM radiology images, and E-Prescriptions inside a single unified clinical workspace.',
          content: [
            'Many hospitals still operate fragmented software from disconnected vendors—forcing clinicians to switch windows between outpatient records, standalone lab PDFs, and external X-ray viewers.',
            'An interoperable smart hospital platform connects MedikaHIS, MedikaLAB LIS, RIS-PACS DICOM imaging, and mobile executive dashboards through standardized RESTful APIs and HL7 FHIR messaging.',
            'The result is a seamless patient journey from APM self-check-in kiosk to discharge billing—boosting clinician satisfaction for both private specialty hospitals and high-volume government referral centers.',
          ],
        },
      ]
    : [
        {
          id: 'rme-satusehat-no-claim-2026',
          title: 'SATUSEHAT RME & Era "No RME, No Claim" bagi Rumah Sakit Pemerintah dan Swasta',
          category: 'RS Pemerintah & Regulasi',
          readTime: '6 min baca',
          date: '2026',
          summary:
            'Bagaimana Permenkes No. 6/2026 dan integrasi wajib FHIR R4 real-time mengubah verifikasi klaim BPJS, TTE tersertifikasi, dan kewajiban pencatatan klinis harian di RS.',
          content: [
            'Transformasi digital rumah sakit di Indonesia telah bergeser dari sekadar imbauan menjadi kewajiban operasional. Hadirnya SATUSEHAT RME dan Permenkes No. 6 Tahun 2026 yang memperbarui kerangka regulasi SIMRS (menggantikan Permenkes 82/2013) mewajibkan RS pemerintah (RSUD/RSUP) maupun swasta terhubung secara real-time dengan ekosistem kesehatan nasional menggunakan standar HL7 FHIR R4.',
            'Seiring arah kebijakan bersama Kemenkes, BPJS Kesehatan, Kemendagri, dan BSSN menuju "No RME, No Claim", verifikasi klaim JKN kini bertumpu pada kelengkapan data digital berbasis Encounter ID, penyelesaian RME pada hari yang sama, dan penggunaan Tanda Tangan Elektronik (TTE) tersertifikasi.',
            'Platform modern seperti MedikaHIS mempermudah kepatuhan ini dengan memetakan data diagnosis (ICD-10), tindakan (ICD-9-CM), hasil lab, radiologi, dan obat secara otomatis ke SATUSEHAT langsung dari alur kerja dokter—menjaga status akreditasi STARKES sekaligus kelancaran arus kas rumah sakit.',
          ],
        },
        {
          id: 'kris-bpjs-bed-management-2026',
          title: 'Kesiapan Sistem IT Rumah Sakit Menghadapi KRIS BPJS & Transparansi Bed Real-Time',
          category: 'RS Pemerintah & Regulasi',
          readTime: '5 min baca',
          date: '2026',
          summary:
            'Penerapan Kelas Rawat Inap Standar (KRIS) menuntut denah tempat tidur live, monitoring BOR otomatis, serta sinkronisasi antrean Mobile JKN yang akurat.',
          content: [
            'Implementasi Kelas Rawat Inap Standar (KRIS) bukan hanya soal penataan fisik ruang perawatan, melainkan juga menuntut sistem informasi rumah sakit (SIMRS) mampu menampilkan ketersediaan tempat tidur, status kesiapan kamar, dan antrean pasien secara transparan dan real-time.',
            'Baik rumah sakit pemerintah (RSUD) maupun RS swasta mitra BPJS memperoleh efisiensi besar dari modul denah bed rawat inap yang terhubung langsung ke Antrol JKN dan dashboard Bed Occupancy Rate (BOR), memangkas komunikasi manual antara triase IGD, admisi, dan ruang perawatan.',
            'Dengan preset tipe rumah sakit pada MedikaHIS (Tipe A, B, C, D & D Pratama), jajaran direksi dapat memantau kapasitas layanan melalui web maupun mobile sekaligus menjaga sinkronisasi rujukan nasional SISRUTE.',
          ],
        },
        {
          id: 'private-hospital-value-based-care',
          title: 'Value-Based Healthcare & Clinical Pathway pada Jejaring Rumah Sakit Swasta Modern',
          category: 'RS Swasta & Efisiensi',
          readTime: '5 min baca',
          date: '2026',
          summary:
            'Strategi rumah sakit swasta mengoptimalkan Clinical Pathway digital, kendali LOS, dan dashboard BI eksekutif demi mutu klinis tinggi dan efisiensi klaim INA-CBG.',
          content: [
            'Meningkatnya biaya operasional dan ketatnya audit penjamin mendorong grup rumah sakit swasta beralih ke paradigma Value-Based Healthcare—mengukur keberhasilan layanan dari kesembuhan pasien sekaligus efisiensi pembiayaan.',
            'Modul Clinical Pathway pada MedikaHIS membantu memantau kepatuhan alur harian DPJP, mendeteksi deviasi variansi serta potensi pembengkakan Length of Stay (LOS) sejak dini sebelum pasien pulang.',
            'Dipadukan dengan manajemen Farmasi Multi-Depo (antrean E-Resep, telaah klinis 7 benar apoteker, dan stok opname) serta Akuntansi RS double-entry, manajemen memperoleh visibilitas kinerja finansial tiap unit secara transparan tanpa mengurangi mutu layanan medis.',
          ],
        },
        {
          id: 'ekatalog-uu-pdp-hospital-security',
          title: 'Modernisasi E-Katalog, Kepatuhan UU PDP & Ketahanan Siber di Rumah Sakit',
          category: 'RS Swasta & Efisiensi',
          readTime: '5 min baca',
          date: '2026',
          summary:
            'Mengapa RS pemerintah maupun swasta memprioritaskan solusi terstandar E-Katalog, segmentasi VLAN medis, dan jejak audit RBAC untuk melindungi data pasien.',
          content: [
            'Pengadaan teknologi modernisasi rumah sakit—mulai dari SIMRS, RIS-PACS, server, hingga instrumen medis—kian dipercepat melalui ekosistem transparan E-Katalog LKPP sektor kesehatan agar mutu teknologi dapat terstandar di berbagai daerah.',
            'Di sisi lain, tingginya risiko kebocoran data membuat rumah sakit wajib mematuhi Undang-Undang Pelindungan Data Pribadi (UU PDP) dan standar penyelenggara sistem elektronik. Aplikasi legacy tertutup tanpa enkripsi dan kontrol akses berisiko besar secara hukum maupun operasional.',
            'Arsitektur ideal menggabungkan isolasi jaringan VLAN medis, kontrol akses berbasis peran (RBAC), pencatatan audit trail menyeluruh, serta mekanisme backup terenkripsi agar layanan rumah sakit 24/7 tetap tangguh.',
          ],
        },
        {
          id: 'lis-analyzer-integration-guide',
          title: 'Memangkas TAT Laboratorium dengan Interfacing Analyzer Bi-Directional (ASTM/HL7)',
          category: 'Interoperabilitas & LIS',
          readTime: '4 min baca',
          date: '2026',
          summary:
            'Koneksi langsung instrumen hematologi, kimia klinik, dan imunologi ke LIS MedikaLAB menghilangkan salah ketik manual serta mempercepat keputusan klinis.',
          content: [
            'Di laboratorium rumah sakit pemerintah maupun swasta bervolume tinggi, input hasil uji secara manual memperlambat penanganan pasien IGD/rawat inap dan membuka celah kesalahan transkripsi angka klinis.',
            'Melalui komunikasi bi-directional Host Query berbasis standar ASTM E1381/E1394 dan HL7 v2.x, mesin analyzer otomatis membaca barcode tabung, mengeksekusi order uji, dan mengirim hasil langsung ke MedikaLAB LIS.',
            'Dilengkapi peringatan nilai kritis (Critical Value Alert), kontrol kualitas internal Westgard Rules, dan lembar hasil PDF ber-QR Code yang tersinkron ke RME MedikaHIS, dokter Sp.PK dapat langsung memprioritaskan hasil kritis.',
          ],
        },
        {
          id: 'smart-hospital-interoperability-pacs',
          title: 'Menyatukan SIMRS, LIS, RIS-PACS & Aplikasi Mobile dalam Ekosistem Smart Hospital',
          category: 'Interoperabilitas & LIS',
          readTime: '5 min baca',
          date: '2026',
          summary:
            'Menghilangkan silo data antar-instalasi agar dokter menelaah tren lab, citra DICOM radiologi, dan E-Resep dalam satu jendela kerja klinis terpadu.',
          content: [
            'Banyak rumah sakit masih mengoperasikan aplikasi terpisah dari beragam vendor—memaksa tenaga medis berpindah-pindah layar untuk memeriksa resume poli, file PDF lab, hingga viewer rontgen eksternal.',
            'Ekosistem Smart Hospital modern menyatukan MedikaHIS, MedikaLAB LIS, integrasi radiologi RIS-PACS DICOM, dan dashboard eksekutif mobile melalui RESTful API terstandar dan protokol HL7 FHIR.',
            'Hasilnya adalah perjalanan pasien yang mulus mulai dari pendaftaran Kiosk APM, pelayanan medis, penunjang diagnostik, hingga kasir dan klaim—baik untuk RS swasta berorientasi layanan prima maupun RS rujukan pemerintah.',
          ],
        },
      ];

export const INSIGHT_ARTICLES = getInsightArticles('id');

export const getSyntheticLabSamples = (lang: Language) =>
  lang === 'en'
    ? [
        {
          id: 'SMP-8091',
          patient: 'Patient A*** (Synthetic)',
          test: 'Complete Blood Count (CBC 5-Diff)',
          department: 'Hematology',
          status: 'Completed & Validated',
          analyzer: 'Sysmex XN Series (Sim)',
          time: '3m ago',
          tat: '18 min',
        },
        {
          id: 'SMP-8092',
          patient: 'Patient B*** (Synthetic)',
          test: 'Liver Function (AST, ALT, Bilirubin)',
          department: 'Clinical Chemistry',
          status: 'Running on Analyzer',
          analyzer: 'Cobas c311 (Sim)',
          time: '7m ago',
          tat: '24 min',
        },
        {
          id: 'SMP-8093',
          patient: 'Patient C*** (Synthetic)',
          test: 'HbA1c & Fasting Glucose',
          department: 'Clinical Chemistry',
          status: 'Awaiting Sp.PK Validation',
          analyzer: 'D-10 Hemoglobin (Sim)',
          time: '11m ago',
          tat: '31 min',
        },
        {
          id: 'SMP-8094',
          patient: 'Patient D*** (Synthetic)',
          test: 'Lipid Profile & Cholesterol',
          department: 'Clinical Chemistry',
          status: 'Sample Received at Lab',
          analyzer: 'Device Queue',
          time: '14m ago',
          tat: 'In Progress',
        },
        {
          id: 'SMP-8095',
          patient: 'Patient E*** (Synthetic)',
          test: 'Microscopic Urinalysis',
          department: 'Urinalysis',
          status: 'Completed & Validated',
          analyzer: 'Urisys 1100 (Sim)',
          time: '19m ago',
          tat: '15 min',
        },
      ]
    : [
        {
          id: 'SMP-8091',
          patient: 'Pasien A*** (Sintetis)',
          test: 'Darah Lengkap (CBC 5-Diff)',
          department: 'Hematologi',
          status: 'Selesai & Tervalidasi',
          analyzer: 'Sysmex XN Series (Simulasi)',
          time: '3 mnt lalu',
          tat: '18 mnt',
        },
        {
          id: 'SMP-8092',
          patient: 'Pasien B*** (Sintetis)',
          test: 'Fungsi Hati (SGOT, SGPT, Bilirubin)',
          department: 'Kimia Klinik',
          status: 'Running on Analyzer',
          analyzer: 'Cobas c311 (Simulasi)',
          time: '7 mnt lalu',
          tat: '24 mnt',
        },
        {
          id: 'SMP-8093',
          patient: 'Pasien C*** (Sintetis)',
          test: 'HbA1c & Glukosa Puasa',
          department: 'Kimia Klinik',
          status: 'Menunggu Validasi Sp.PK',
          analyzer: 'D-10 Hemoglobin (Simulasi)',
          time: '11 mnt lalu',
          tat: '31 mnt',
        },
        {
          id: 'SMP-8094',
          patient: 'Pasien D*** (Sintetis)',
          test: 'Profil Lipid & Kolesterol',
          department: 'Kimia Klinik',
          status: 'Sampel Diterima di Lab',
          analyzer: 'Antrean Alat',
          time: '14 mnt lalu',
          tat: 'Dalam Proses',
        },
        {
          id: 'SMP-8095',
          patient: 'Pasien E*** (Sintetis)',
          test: 'Urinalisis Mikroskopis',
          department: 'Urinalisis',
          status: 'Selesai & Tervalidasi',
          analyzer: 'Urisys 1100 (Simulasi)',
          time: '19 mnt lalu',
          tat: '15 mnt',
        },
      ];

export const SYNTHETIC_LAB_SAMPLES = getSyntheticLabSamples('id');

export const getSyntheticInstrumentNodes = (lang: Language) =>
  lang === 'en'
    ? [
        {
          id: 'INST-01',
          name: 'Hematology Analyzer 01',
          type: 'Hematology',
          protocol: 'ASTM E1394',
          connection: 'TCP/IP',
          status: 'Online',
          lastPacket: 'Payload Sent: WBC, RBC, PLT',
        },
        {
          id: 'INST-02',
          name: 'Clinical Chemistry 02',
          type: 'Clinical Chemistry',
          protocol: 'HL7 v2.5',
          connection: 'RS-232 Converter',
          status: 'Online',
          lastPacket: 'Work Order #8092 Received',
        },
        {
          id: 'INST-03',
          name: 'Immunoassay System 01',
          type: 'Immunology',
          protocol: 'ASTM E1381',
          connection: 'TCP/IP',
          status: 'Online',
          lastPacket: 'Heartbeat OK',
        },
        {
          id: 'INST-04',
          name: 'Urine Analyzer 01',
          type: 'Urinalysis',
          protocol: 'Serial RS-232',
          connection: 'Virtual COM',
          status: 'Online',
          lastPacket: 'Batch #23 Completed',
        },
      ]
    : [
        {
          id: 'INST-01',
          name: 'Hematology Analyzer 01',
          type: 'Hematology',
          protocol: 'ASTM E1394',
          connection: 'TCP/IP',
          status: 'Online',
          lastPacket: 'Data Terkirim: WBC, RBC, PLT',
        },
        {
          id: 'INST-02',
          name: 'Clinical Chemistry 02',
          type: 'Kimia Klinik',
          protocol: 'HL7 v2.5',
          connection: 'RS-232 Converter',
          status: 'Online',
          lastPacket: 'Work Order #8092 Diterima',
        },
        {
          id: 'INST-03',
          name: 'Immunoassay System 01',
          type: 'Imunologi',
          protocol: 'ASTM E1381',
          connection: 'TCP/IP',
          status: 'Online',
          lastPacket: 'Heartbeat OK',
        },
        {
          id: 'INST-04',
          name: 'Urine Analyzer 01',
          type: 'Urinalisis',
          protocol: 'Serial RS-232',
          connection: 'Virtual COM',
          status: 'Online',
          lastPacket: 'Batch #23 Selesai',
        },
      ];

export const SYNTHETIC_INSTRUMENT_NODES = getSyntheticInstrumentNodes('id');
