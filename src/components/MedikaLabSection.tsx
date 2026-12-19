import React, { useState } from 'react';
import {
  FlaskConical,
  CheckCircle2,
  QrCode,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { getSyntheticLabSamples, MEDIKALAB_LOGO } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface MedikaLabSectionProps {
  onOpenDemoRequest: () => void;
  onNavigateContact: () => void;
}

export const MedikaLabSection: React.FC<MedikaLabSectionProps> = ({
  onOpenDemoRequest,
}) => {
  const { language, isEn } = useLanguage();
  const [selectedWorkflowStep, setSelectedWorkflowStep] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'interactive' | 'modules'>('overview');

  const syntheticSamples = getSyntheticLabSamples(language);

  const workflowSteps = isEn
    ? [
        {
          title: '1. Pre-Analytical & Registration',
          desc: 'Patient registration, test panel ordering, barcode specimen label printing (Code 128 / QR Code), and sample eligibility verification.',
          tech: 'Barcode Thermal Printer / Web Registration / HIS Sync',
        },
        {
          title: '2. Interfacing & Analytical',
          desc: 'Automated work order transmission to laboratory analyzers (Host Query) via ASTM/HL7 without manual test selection on the instrument.',
          tech: 'Bi-directional Analyzer Bridging (Hematology, Chemistry, Immunology)',
        },
        {
          title: '3. Post-Analytical & Validation',
          desc: 'Automated numeric result capture, Critical Value Alerts, technical analyst verification, and clinical pathologist (Sp.PK) sign-off.',
          tech: 'Multi-level Verification Matrix & E-Signatures',
        },
        {
          title: '4. Reporting & Distribution',
          desc: 'Official PDF laboratory report generation with QR Code verification, delivered directly to ward EMRs and patient portals.',
          tech: 'Automated PDF Engine / Email & WhatsApp Delivery Ready',
        },
      ]
    : [
        {
          title: '1. Pra-Analitik & Registrasi',
          desc: 'Pendaftaran pasien, pemilihan paket pemeriksaan laboratorium, penerbitan barcode spesimen (Code 128 / QR Code), dan verifikasi kelayakan sampel.',
          tech: 'Barcode Thermal Printer / Web Registration / HIS Sync',
        },
        {
          title: '2. Interfacing & Analitik',
          desc: 'Pengiriman order uji otomatis ke mesin analyzer laboratorium (Host Query) via protokol ASTM/HL7 tanpa perlu pemilihan tes manual di alat.',
          tech: 'Bi-directional Analyzer Bridging (Hematologi, Kimia, Imunologi)',
        },
        {
          title: '3. Pasca-Analitik & Validasi',
          desc: 'Penangkapan nilai numerik hasil uji, peringatan nilai kritis (Critical Value Alert), verifikasi teknis oleh analis lab, dan pengesahan dokter Sp.PK.',
          tech: 'Multi-level Verification Matrix & E-Signatures',
        },
        {
          title: '4. Pelaporan & Distribusi',
          desc: 'Penerbitan lembar hasil laboratorium berformat PDF resmi dengan QR Code verifikasi keaslian, pengiriman langsung ke EMR ruangan dan portal pasien.',
          tech: 'Automated PDF Engine / Email & WhatsApp Delivery Ready',
        },
      ];

  const capabilities = isEn
    ? [
        {
          title: 'Laboratory Workflow Management',
          tag: 'Workflow',
          desc: 'Specimen flow orchestration from registration, phlebotomy queues, tube distribution to analyst benches, and archiving.',
        },
        {
          title: 'Sample & Specimen Tracking',
          tag: 'Barcode Tracking',
          desc: 'Unique 1D/2D barcode labeling on every tube to prevent mix-ups and enable complete audit trails.',
        },
        {
          title: 'Examination Data Management',
          tag: 'Parameter Master',
          desc: 'Age- and sex-specific normal ranges, Critical/Panic Value thresholds, and automated clinical footnotes.',
        },
        {
          title: 'Result Processing & Reporting',
          tag: 'Report Engine',
          desc: 'Clean, professional laboratory result sheets complete with historical trend charts.',
        },
        {
          title: 'Laboratory Executive Dashboard',
          tag: 'Analytics & TAT',
          desc: 'Live monitoring of Turnaround Time (TAT), specimen reject rates, and daily test volumes.',
        },
        {
          title: 'Analyzer & Instrument Interfacing',
          tag: 'Device Link',
          desc: 'Direct communication with hematology, chemistry, electrolyte, and urinalysis instruments via ASTM E1381/1394 or HL7.',
        },
        {
          title: 'Integration with Hospital System (HIS)',
          tag: 'SIMRS Bridging',
          desc: 'Receives exam orders from clinics/wards via MedikaHIS and pushes validated results back seamlessly.',
        },
        {
          title: 'Data Management & Reporting',
          tag: 'Data Governance',
          desc: 'Centralized laboratory history storage with role-based access control (RBAC) and scheduled backups.',
        },
      ]
    : [
        {
          title: 'Laboratory Workflow Management',
          tag: 'Alur Kerja',
          desc: 'Penataan alur spesimen dari pendaftaran, antrean sampling flebotomi, distribusi tabung ke meja analis, hingga arsip sampel.',
        },
        {
          title: 'Sample & Specimen Tracking',
          tag: 'Tracking Barcode',
          desc: 'Pemberian identitas unik barcode 1D/2D pada setiap tabung untuk mencegah tertukar sampel dan memudahkan audit jejak spesimen.',
        },
        {
          title: 'Examination Data Management',
          tag: 'Master Parameter',
          desc: 'Konfigurasi rentang nilai normal berbasis usia dan jenis kelamin, batas kritis (Panic Value), serta catatan klinis otomatis.',
        },
        {
          title: 'Result Processing & Reporting',
          tag: 'Otomasi Laporan',
          desc: 'Penyusunan format lembar hasil lab yang rapi, profesional, dilengkapi grafik tren riwayat hasil tes sebelumnya.',
        },
        {
          title: 'Laboratory Executive Dashboard',
          tag: 'Analitik & TAT',
          desc: 'Pemantauan indikator mutu laboratorium seperti Turnaround Time (TAT), rasio sampel ditolak (reject rate), dan volume pemeriksaan harian.',
        },
        {
          title: 'Analyzer & Instrument Interfacing',
          tag: 'Koneksi Alat',
          desc: 'Komunikasi langsung dengan alat hematologi, kimia darah, elektrolit, dan urinalisis via protokol ASTM E1381/1394 atau HL7.',
        },
        {
          title: 'Integration with Hospital System (HIS)',
          tag: 'Bridging SIMRS',
          desc: 'Penerimaan order pemeriksaan dari poliklinik/rawat inap (termasuk MedikaHIS) dan pengiriman hasil validasi ke rekam medis.',
        },
        {
          title: 'Data Management & Reporting',
          tag: 'Tata Kelola Data',
          desc: 'Penyimpanan terpusat riwayat pemeriksaan laboratorium dengan hak akses berjenjang (RBAC) dan backup berkala.',
        },
      ];

  return (
    <section id="medikalab-section" className="py-24 bg-white text-slate-800 relative overflow-hidden border-b border-slate-200">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-50/50 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-sky-50/60 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with Official MedikaLAB Logo */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 bg-white rounded-2xl border border-teal-200 shadow-xs inline-flex items-center">
              <img
                src={MEDIKALAB_LOGO}
                alt="MedikaLAB Laboratory Information System"
                className="h-9 sm:h-11 w-auto object-contain"
              />
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold tracking-wide shadow-xs">
              <FlaskConical className="w-4 h-4 text-teal-600" />
              <span>
                {isEn
                  ? 'FLAGSHIP LABORATORY INFORMATION SYSTEM (LIS)'
                  : 'SOLUSI SISTEM INFORMASI LABORATORIUM (LIS) UNGGULAN'}
              </span>
            </div>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            {isEn ? 'Streamline Your Laboratory Workflow with ' : 'Digitalisasi Alur Kerja Laboratorium dengan '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-sky-600">
              MedikaLAB
            </span>
          </h2>

          <p className="text-base text-slate-600 leading-relaxed">
            {isEn
              ? 'MedikaLAB is a Laboratory Information System built to digitize laboratory operations, examination data management, analyzer interfacing, and accurate clinical reporting.'
              : 'MedikaLAB merupakan solusi Laboratory Information System yang dikembangkan untuk mendukung digitalisasi proses operasional laboratorium, pengelolaan informasi pemeriksaan, dan integrasi alur kerja laboratorium.'}
          </p>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>
              {isEn ? (
                <>
                  <b>Specification Note:</b> All capability areas below are <b>Customizable Examples</b> that can be tailored to your laboratory’s operational needs.
                </>
              ) : (
                <>
                  <b>Catatan Spesifikasi:</b> Seluruh area kapabilitas di bawah ini merupakan <b>Contoh Kapabilitas</b> yang <b>Dapat Disesuaikan dengan Kebutuhan</b> operasional laboratorium Anda.
                </>
              )}
            </span>
          </div>
        </div>

        {/* Tab Navigators */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-8 text-xs font-bold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-xl transition-all ${
              activeTab === 'overview'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {isEn ? 'Capability Scope' : 'Ruang Lingkup Kapabilitas'}
          </button>
          <button
            onClick={() => setActiveTab('interactive')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'interactive'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${activeTab === 'interactive' ? 'text-white' : 'text-teal-500'}`} />
            <span>{isEn ? 'MedikaLAB Workflow Simulation' : 'Simulasi Alur Kerja MedikaLAB'}</span>
          </button>
          <button
            onClick={() => setActiveTab('modules')}
            className={`px-4 py-2.5 rounded-xl transition-all ${
              activeTab === 'modules'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {isEn ? 'Synthetic Dashboard Preview' : 'Antarmuka & Dashboard Sintetis'}
          </button>
        </div>

        {/* Tab 1 */}
        {activeTab === 'overview' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {capabilities.map((cap, i) => (
                <div
                  key={i}
                  className="bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:border-teal-500 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                        {cap.tag}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">0{i + 1}</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{cap.desc}</p>
                  </div>
                  <div className="text-[10px] text-teal-700 font-mono flex items-center gap-1 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{isEn ? 'Fully Customizable' : 'Dapat Disesuaikan Kebutuhan'}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-r from-teal-50 via-sky-50 to-slate-50 border border-teal-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-teal-700 uppercase">
                  {isEn ? 'Schedule a Dedicated Session' : 'Jadwalkan Konsultasi Khusus'}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {isEn
                    ? 'Want to See How MedikaLAB Fits Your Laboratory?'
                    : 'Ingin Mengetahui Bagaimana MedikaLAB Disesuaikan dengan Lab Anda?'}
                </h3>
                <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                  {isEn
                    ? 'Discuss daily sample volumes, analyzer models to integrate, and your preferred validation workflow with our technical consultants.'
                    : 'Diskusikan kapasitas pengujian harian, daftar instrumen analyzer yang Anda gunakan, dan alur kerja validasi yang diinginkan bersama konsultan teknis kami.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  onClick={onOpenDemoRequest}
                  className="px-6 py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all shadow-sm"
                >
                  {isEn ? 'Schedule MedikaLAB Demo' : 'Jadwalkan Demo MedikaLAB'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2 */}
        {activeTab === 'interactive' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-mono font-bold text-teal-800 uppercase tracking-wider block mb-2">
                {isEn ? 'Four Integrated Workflow Phases:' : 'Empat Fase Alur Kerja Terintegrasi:'}
              </span>
              {workflowSteps.map((step, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedWorkflowStep(idx)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedWorkflowStep === idx
                      ? 'bg-teal-50/80 border-teal-500 text-slate-900 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="font-extrabold text-xs flex items-center justify-between mb-1">
                    <span className={selectedWorkflowStep === idx ? 'text-teal-800' : 'text-slate-800'}>
                      {step.title}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                      Step {idx + 1}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">{step.desc}</p>
                  <div className="mt-2 text-[10px] font-mono text-teal-700 bg-white px-2 py-1 rounded border border-slate-200 font-medium">
                    {isEn ? 'Tech:' : 'Teknologi:'} {step.tech}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-teal-600" />
                  <span className="font-bold text-sm text-slate-900">
                    {isEn ? 'Stage View:' : 'Visualisasi Tahap:'} {workflowSteps[selectedWorkflowStep].title}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 font-bold">
                  Interactive Node
                </span>
              </div>

              {selectedWorkflowStep === 0 && (
                <div className="space-y-4 text-xs font-mono">
                  <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-teal-800 font-bold">
                      <span>{isEn ? 'LAB EXAMINATION ORDER CARD' : 'KARTU PERMINTAAN PEMERIKSAAN LAB'}</span>
                      <span className="text-slate-500">#ORD-LAB-2026-991</span>
                    </div>
                    <div className="text-slate-600 text-[11px] font-sans">
                      {isEn
                        ? 'Patient: Mr. X*** (Synthetic) • Age: 42y • Unit: Internal Medicine Clinic'
                        : 'Pasien: Tn. X*** (Data Sintetis) • Usia: 42 Th • Asal: Rawat Jalan Poliklinik Penyakit Dalam'}
                    </div>
                    <div className="p-3 bg-slate-50 text-slate-900 rounded-lg flex items-center justify-between font-sans border border-slate-200">
                      <div>
                        <div className="text-[10px] text-slate-500 font-mono">
                          {isEn ? 'SPECIMEN BARCODE' : 'BARCODE SPESIMEN'}
                        </div>
                        <div className="font-bold text-sm tracking-widest">||| | |||| | |||||| || |</div>
                        <div className="text-[10px] font-mono text-slate-700 font-bold">SMP-8099-EDTA</div>
                      </div>
                      <div className="text-right text-xs">
                        <span className="font-bold block text-slate-900">
                          {isEn ? 'Purple Tube (K2-EDTA)' : 'Tabung Ungu (K2-EDTA)'}
                        </span>
                        <span className="text-slate-500 text-[10px]">Volume: 3.0 mL</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedWorkflowStep === 1 && (
                <div className="space-y-4 text-xs font-mono">
                  <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                    <div className="text-teal-800 font-bold flex items-center justify-between">
                      <span>{isEn ? 'HOST QUERY LOG (ASTM E1394)' : 'LOG KOMUNIKASI HOST QUERY (ASTM E1394)'}</span>
                      <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[10px] font-bold">
                        HANDSHAKE OK
                      </span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-[11px] text-slate-700 space-y-1 overflow-x-auto">
                      <div className="text-sky-700 font-medium">&gt; ANALYZER: &lt;ENQ&gt; (Query Sample Barcode SMP-8099)</div>
                      <div className="text-teal-700 font-medium">&lt; MEDIKALAB: &lt;ACK&gt; (Order: CBC + Diff + ESR)</div>
                      <div className="text-slate-600">&gt; ANALYZER: Running Rack #03 Position #02...</div>
                      <div className="text-emerald-700 font-bold">&gt; RESULT TRANSMITTED: WBC 7.2 | RBC 4.8 | HGB 14.2 | PLT 245</div>
                    </div>
                  </div>
                </div>
              )}

              {selectedWorkflowStep === 2 && (
                <div className="space-y-4 text-xs">
                  <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3 font-mono">
                    <div className="text-teal-800 font-bold flex items-center justify-between">
                      <span>{isEn ? 'MULTI-TIER VALIDATION MATRIX' : 'MATRIKS VALIDASI BERJENJANG'}</span>
                      <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[10px] font-bold">
                        NORMAL RANGE PASS
                      </span>
                    </div>
                    <div className="space-y-2 text-[11px]">
                      <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="font-sans font-medium text-slate-800">Hemoglobin (HGB)</span>
                        <span className="font-bold text-slate-900">14.2 g/dL</span>
                        <span className="text-slate-500">{isEn ? 'Ref: 13.0 - 17.0' : 'Nilai Normal: 13.0 - 17.0'}</span>
                        <span className="text-emerald-700 font-bold">Normal</span>
                      </div>
                      <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="font-sans font-medium text-slate-800">Leukocytes (WBC)</span>
                        <span className="font-bold text-slate-900">7.200 /uL</span>
                        <span className="text-slate-500">{isEn ? 'Ref: 4.000 - 10.000' : 'Nilai Normal: 4.000 - 10.000'}</span>
                        <span className="text-emerald-700 font-bold">Normal</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100 text-[10px] text-slate-600 font-sans">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                      <span>
                        {isEn
                          ? 'Verified by: Laboratory Analyst (Digital Timestamp)'
                          : 'Diverifikasi oleh: Analis Laboratorium (Digital Timestamp)'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {selectedWorkflowStep === 3 && (
                <div className="space-y-4 text-xs font-mono">
                  <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                    <div className="flex justify-between items-center text-teal-800 font-bold">
                      <span>{isEn ? 'ELECTRONIC LAB REPORT' : 'LEMBAR HASIL LABORATORIUM ELEKTRONIK'}</span>
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded text-[10px] font-bold">
                        {isEn ? 'PUBLISHED' : 'TERBIT RESMI'}
                      </span>
                    </div>
                    <div className="p-3.5 bg-slate-50 text-slate-900 rounded-lg flex items-center justify-between font-sans border border-slate-200">
                      <div>
                        <div className="font-bold text-xs">
                          {isEn ? 'Partner Hospital / Diagnostic Lab' : 'RS / Lab Diagnostik Partner'}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {isEn ? 'Registration No:' : 'Nomor Registrasi:'} LAB-2026-991
                        </div>
                        <div className="text-[10px] text-emerald-700 font-bold mt-1">
                          {isEn ? 'Pathologist Sp.PK: Verified E-Signature' : 'Dokter Sp.PK: Verified E-Signature'}
                        </div>
                      </div>
                      <div className="w-12 h-12 bg-white border border-slate-300 rounded-lg flex items-center justify-center shadow-xs">
                        <QrCode className="w-9 h-9 text-slate-800" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2 flex justify-between items-center gap-2">
                <span className="text-[11px] text-slate-500 font-sans">
                  {isEn
                    ? 'Want to explore a custom scenario for your lab?'
                    : 'Ingin melihat skenario alur kerja spesifik lab Anda?'}
                </span>
                <button
                  onClick={onOpenDemoRequest}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs shrink-0"
                >
                  {isEn ? 'Request Demo' : 'Ajukan Permintaan Demo'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === 'modules' && (
          <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <span>MedikaLAB Operational Monitor</span>
                  <span className="text-[10px] bg-white text-slate-600 px-2 py-0.5 rounded border border-slate-200 font-mono">
                    v2.4 Synthetic Data
                  </span>
                </h3>
                <p className="text-xs text-slate-500">
                  {isEn
                    ? 'Interface mockup for Turnaround Time and diagnostic instrument utilization monitoring.'
                    : 'Mockup antarmuka pemantauan turn around time dan utilisasi alat diagnostik.'}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-slate-700 font-bold">Analyzer Gateway: Active</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">
                  {isEn ? 'Samples Today (Synthetic)' : 'Total Sampel Hari Ini (Sintetis)'}
                </span>
                <span className="text-2xl font-black font-mono text-slate-900 mt-1 block">214</span>
                <span className="text-[10px] text-teal-700 mt-1 block font-bold">
                  {isEn ? '94% Completed & Validated' : '94% Selesai Tervalidasi'}
                </span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">
                  {isEn ? 'Avg Routine TAT' : 'Rata-Rata TAT Rutin'}
                </span>
                <span className="text-2xl font-black font-mono text-sky-700 mt-1 block">
                  {isEn ? '34 min' : '34 mnt'}
                </span>
                <span className="text-[10px] text-slate-500 mt-1 block">
                  {isEn ? 'Target SOP < 60 min' : 'Target SOP < 60 mnt'}
                </span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">
                  {isEn ? 'Critical Values' : 'Status Nilai Kritis'}
                </span>
                <span className="text-2xl font-black font-mono text-amber-700 mt-1 block">
                  {isEn ? '2 Cases' : '2 Kasus'}
                </span>
                <span className="text-[10px] text-amber-600 mt-1 block font-bold">
                  {isEn ? 'Alert Sent to Clinician' : 'Alert Terkirim ke DPJP'}
                </span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">
                  {isEn ? 'Connected Analyzers' : 'Mesin Terkoneksi'}
                </span>
                <span className="text-2xl font-black font-mono text-teal-700 mt-1 block">
                  {isEn ? '4 Units' : '4 Unit'}
                </span>
                <span className="text-[10px] text-slate-500 mt-1 block">Serial & LAN Interface</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-800">
                {isEn
                  ? 'Recent Specimen Processing Queue (Synthetic Simulation)'
                  : 'Daftar Pemrosesan Spesimen Terkini (Simulasi Data Sintetis)'}
              </div>
              <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200">
                <table className="w-full text-left font-mono text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-[10px] text-slate-600 uppercase">
                      <th className="py-3 px-3">{isEn ? 'Specimen ID' : 'ID Spesimen'}</th>
                      <th className="py-3 px-3">{isEn ? 'Patient' : 'Pasien'}</th>
                      <th className="py-3 px-3 font-sans">{isEn ? 'Examination' : 'Pemeriksaan'}</th>
                      <th className="py-3 px-3">{isEn ? 'Department' : 'Departemen'}</th>
                      <th className="py-3 px-3">{isEn ? 'Target Device' : 'Alat Target'}</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3">TAT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {syntheticSamples.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50 text-slate-700">
                        <td className="py-2.5 px-3 font-bold text-sky-700">{s.id}</td>
                        <td className="py-2.5 px-3">{s.patient}</td>
                        <td className="py-2.5 px-3 font-sans font-medium text-slate-900">{s.test}</td>
                        <td className="py-2.5 px-3 text-slate-500">{s.department}</td>
                        <td className="py-2.5 px-3 text-teal-700">{s.analyzer}</td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              s.status.includes('Tervalidasi') || s.status.includes('Validated')
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : s.status.includes('Running')
                                ? 'bg-sky-50 text-sky-700 border border-sky-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}
                          >
                            {s.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-500">{s.tat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-600 font-sans">
                {isEn
                  ? 'Consultations can cover custom lab report templates, reference range masters, or additional analyzer drivers.'
                  : 'Formulir konsultasi dapat mencakup penyesuaian formulir lab, master nilai rujukan, atau penambahan jenis instrumen.'}
              </span>
              <button
                onClick={onOpenDemoRequest}
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-colors shrink-0 shadow-xs"
              >
                {isEn ? 'Schedule MedikaLAB Demo' : 'Jadwalkan Demo MedikaLAB'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
