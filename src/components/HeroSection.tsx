import React, { useState, useEffect } from 'react';
import {
  FlaskConical,
  Cpu,
  Building2,
  ChevronRight,
  Radio,
  ShieldCheck,
  RefreshCw,
  Database,
  SlidersHorizontal,
  Leaf,
} from 'lucide-react';
import {
  getCompanyInfo,
  getSyntheticLabSamples,
  getSyntheticInstrumentNodes,
  MEDIKAHIS_LOGO,
  MEDIKALAB_LOGO,
  MEDIKAENVIRO_LOGO,
} from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface HeroSectionProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: (solution?: string) => void;
  onOpenEstimator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenEstimator,
}) => {
  const { language, isEn } = useLanguage();
  const companyInfo = getCompanyInfo(language);
  const instrumentNodes = getSyntheticInstrumentNodes(language);

  const [activeTab, setActiveTab] = useState<'workflow' | 'instruments' | 'his'>('workflow');
  const [samples, setSamples] = useState(() => getSyntheticLabSamples(language));
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    setSamples(getSyntheticLabSamples(language));
  }, [language]);

  const triggerSampleSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const newSample = {
        id: `SMP-${Math.floor(8100 + Math.random() * 50)}`,
        patient: isEn
          ? `Patient ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}*** (Synthetic)`
          : `Pasien ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}*** (Sintetis)`,
        test: isEn ? 'Hemostasis / Coagulation Panel' : 'Panel Hemostasis / Faal Koagulasi',
        department: isEn ? 'Hematology' : 'Hematologi',
        status: isEn ? 'Work Order Sent to Analyzer' : 'Work Order Terkirim ke Analyzer',
        analyzer: isEn ? 'Sysmex CS-1600 (Sim)' : 'Sysmex CS-1600 (Simulasi)',
        time: isEn ? 'Just now' : 'Baru saja',
        tat: isEn ? 'Est. 20 min' : 'Estimasi 20 mnt',
      };
      setSamples((prev) => [newSample, ...prev.slice(0, 4)]);
      setIsSimulating(false);
    }, 600);
  };

  return (
    <section className="relative bg-white text-slate-800 pt-12 pb-20 overflow-hidden border-b border-slate-200">
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-sky-100/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/10 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Kolom Kiri */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold tracking-wide shadow-xs">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
              <span>{companyInfo.tagline}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.18] text-slate-900">
              {isEn ? (
                <>
                  Integrated Digital Solutions for{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-teal-600">
                    Modern Hospitals & Laboratories
                  </span>
                </>
              ) : (
                <>
                  Solusi Digital Terintegrasi untuk{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-teal-600">
                    Rumah Sakit & Laboratorium Modern
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
              {isEn
                ? 'PT. Intech Multi Solusi empowers hospitals, clinical & environmental laboratories, and healthcare organizations with MedikaHIS, MedikaLAB, MedikaEnviro, medical device integration, and custom software built around real workflows.'
                : 'PT. Intech Multi Solusi membantu rumah sakit, laboratorium klinik & lingkungan, dan fasilitas kesehatan mengoptimalkan operasional melalui MedikaHIS, MedikaLAB, MedikaEnviro, integrasi perangkat medis, dan teknologi digital yang dirancang sesuai kebutuhan.'}
            </p>

            {/* Flagship Product Logos Quick Bar */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('medikahis')}
                className="flex items-center gap-2.5 px-3.5 py-2 bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-400 rounded-xl shadow-xs transition-all group"
              >
                <img src={MEDIKAHIS_LOGO} alt="MedikaHIS" className="h-6 sm:h-7 w-auto object-contain" />
                <span className="text-[10px] font-mono font-bold text-sky-700 bg-sky-50 border border-sky-200 px-1.5 py-0.5 rounded">
                  HIS
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('medikalab')}
                className="flex items-center gap-2.5 px-3.5 py-2 bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-400 rounded-xl shadow-xs transition-all group"
              >
                <img src={MEDIKALAB_LOGO} alt="MedikaLAB" className="h-6 sm:h-7 w-auto object-contain" />
                <span className="text-[10px] font-mono font-bold text-teal-700 bg-teal-50 border border-teal-200 px-1.5 py-0.5 rounded">
                  LIS
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('medikaenviro')}
                className="flex items-center gap-2.5 px-3.5 py-2 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 rounded-xl shadow-xs transition-all group"
              >
                <img src={MEDIKAENVIRO_LOGO} alt="MedikaEnviro" className="h-6 sm:h-7 w-auto object-contain" />
                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                  ENVIRO
                </span>
              </button>
            </div>

            {/* Trust Statement Box */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-xs max-w-xl">
              <div className="flex items-center gap-2 text-teal-700 text-xs font-bold uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <span>{isEn ? 'System Reliability Principle' : 'Prinsip Keandalan Sistem'}</span>
              </div>
              <div className="text-sm text-slate-800 font-semibold italic">
                “{companyInfo.trustStatement}”
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                {isEn
                  ? 'Engineered to support clinical data accuracy, patient safety, and healthcare operational efficiency.'
                  : 'Dirancang untuk mendukung keakuratan data klinis, keselamatan pasien, dan efisiensi manajemen faskes.'}
              </p>
            </div>

            {/* Core Capability Badges */}
            <div className="flex flex-wrap gap-2 pt-1 text-xs text-slate-700">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/90 flex items-center gap-1.5 font-medium">
                <Building2 className="w-3.5 h-3.5 text-sky-600" /> MedikaHIS (Type A–D Pratama)
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/90 flex items-center gap-1.5 font-medium">
                <FlaskConical className="w-3.5 h-3.5 text-teal-600" /> MedikaLAB LIS
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/90 flex items-center gap-1.5 font-medium">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" /> MedikaEnviro
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/90 flex items-center gap-1.5 font-medium">
                <Cpu className="w-3.5 h-3.5 text-amber-600" /> Device & Analyzer Interfacing
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/90 flex items-center gap-1.5 font-medium">
                <Database className="w-3.5 h-3.5 text-slate-600" /> Custom Software
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => onOpenConsultation()}
                className="px-6 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-extrabold rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center gap-2 text-xs uppercase tracking-wider group"
              >
                <span>{isEn ? 'Consult Your Needs' : 'Konsultasikan Kebutuhan Anda'}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('healthcare')}
                className="px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-xl border border-slate-300 transition-all text-xs shadow-xs"
              >
                {isEn ? 'Explore Solutions' : 'Jelajahi Solusi Kami'}
              </button>

              <button
                onClick={onOpenEstimator}
                className="px-4 py-3.5 text-xs font-bold text-teal-700 hover:text-teal-800 bg-teal-50 hover:bg-teal-100/80 rounded-xl transition-all flex items-center gap-1.5 border border-teal-200"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-teal-600" />
                <span>{isEn ? 'System Needs Estimator' : 'Simulasi Kebutuhan Faskes'}</span>
              </button>
            </div>
          </div>

          {/* Kolom Kanan: Simulator Interaktif */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-400"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                  <span className="text-[11px] font-mono text-slate-600 ml-2 font-medium">
                    Intech Healthcare Gateway • Live Simulator
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded font-mono font-bold">
                  <Radio className="w-3 h-3 text-teal-600 animate-pulse" />
                  <span>NODES CONNECTED</span>
                </div>
              </div>

              <div className="grid grid-cols-3 bg-slate-100/70 p-1 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <button
                  onClick={() => setActiveTab('workflow')}
                  className={`py-2 px-2 text-center rounded-lg transition-colors flex items-center justify-center gap-1.5 text-[11px] ${
                    activeTab === 'workflow' ? 'bg-white text-sky-700 font-bold shadow-xs' : 'hover:text-slate-900'
                  }`}
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>MedikaLAB LIS</span>
                </button>
                <button
                  onClick={() => setActiveTab('instruments')}
                  className={`py-2 px-2 text-center rounded-lg transition-colors flex items-center justify-center gap-1.5 text-[11px] ${
                    activeTab === 'instruments' ? 'bg-white text-teal-700 font-bold shadow-xs' : 'hover:text-slate-900'
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Analyzer Feed</span>
                </button>
                <button
                  onClick={() => setActiveTab('his')}
                  className={`py-2 px-2 text-center rounded-lg transition-colors flex items-center justify-center gap-1.5 text-[11px] ${
                    activeTab === 'his' ? 'bg-white text-amber-700 font-bold shadow-xs' : 'hover:text-slate-900'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>MedikaHIS</span>
                </button>
              </div>

              {activeTab === 'workflow' && (
                <div className="p-4 space-y-3 font-sans">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-sky-600"></span>
                      {isEn ? 'Diagnostic Specimen Queue (Synthetic)' : 'Antrean Spesimen Diagnostik (Data Sintetis)'}
                    </span>
                    <button
                      onClick={triggerSampleSimulation}
                      disabled={isSimulating}
                      className="text-[11px] text-sky-700 hover:text-sky-800 font-mono flex items-center gap-1 bg-sky-50 border border-sky-200 px-2.5 py-1 rounded-lg transition-colors disabled:opacity-50 font-bold"
                    >
                      <RefreshCw className={`w-3 h-3 ${isSimulating ? 'animate-spin' : ''}`} />
                      <span>{isEn ? 'Simulate Sample' : 'Simulasikan Sampel'}</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {samples.map((s) => (
                      <div
                        key={s.id}
                        className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 transition-all flex items-center justify-between text-xs"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-sky-700 text-[11px]">{s.id}</span>
                            <span className="text-slate-900 font-medium text-[11px]">{s.test}</span>
                          </div>
                          <div className="text-[10px] text-slate-500 flex items-center gap-2">
                            <span>{s.patient}</span>
                            <span>•</span>
                            <span className="font-mono text-teal-700 font-medium">{s.analyzer}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span
                            className={`inline-block text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                              s.status.includes('Tervalidasi') || s.status.includes('Validated')
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : s.status.includes('Running')
                                ? 'bg-sky-50 text-sky-700 border border-sky-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}
                          >
                            {s.status}
                          </span>
                          <span className="block text-[9px] text-slate-400 font-mono mt-0.5">{s.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[10px] text-slate-600 flex items-center justify-between">
                    <span>
                      {isEn ? 'Barcode:' : 'Protokol Barcode:'} <b>Code 128 / QR</b>
                    </span>
                    <span>
                      {isEn ? 'Interfacing:' : 'Interfacing:'} <b>Bi-directional Host Query</b>
                    </span>
                  </div>
                </div>
              )}

              {activeTab === 'instruments' && (
                <div className="p-4 space-y-3 font-sans">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">Port & Analyzer Interface Gateway</span>
                    <span className="text-[10px] font-mono text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                      4 Active Ports
                    </span>
                  </div>

                  <div className="space-y-2">
                    {instrumentNodes.map((node) => (
                      <div key={node.id} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{node.name}</span>
                          <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded font-mono font-bold">
                            {node.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-slate-600 font-mono">
                          <span>
                            {isEn ? 'Protocol:' : 'Protokol:'} <b className="text-teal-700">{node.protocol}</b>
                          </span>
                          <span>
                            {isEn ? 'Link:' : 'Koneksi:'} <b className="text-sky-700">{node.connection}</b>
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-600 font-mono bg-white p-1.5 rounded border border-slate-200">
                          Packet: {node.lastPacket}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'his' && (
                <div className="p-4 space-y-3 font-sans text-xs">
                  <div className="font-bold text-slate-800">
                    {isEn ? 'MedikaHIS Interoperability Simulation' : 'Simulasi Interoperabilitas MedikaHIS'}
                  </div>
                  <div className="space-y-2">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-900">
                          {isEn ? 'Inpatient Lab Order' : 'Order Laboratorium Rawat Inap'}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {isEn ? 'Room Mawar 204 → Attending Pediatrician' : 'Kamar Mawar 204 → Dokter DPJP Sp.A'}
                        </div>
                      </div>
                      <span className="text-[10px] bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded font-mono font-bold">
                        {isEn ? 'Synced to LIS' : 'Auto Synced ke LIS'}
                      </span>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-900">
                          {isEn ? 'Chest X-Ray Result (PACS)' : 'Hasil Rontgen Thorax (PACS)'}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {isEn ? 'DICOM Server → Pulmonology Workstation' : 'DICOM Server → Workstation Poli Paru'}
                        </div>
                      </div>
                      <span className="text-[10px] bg-teal-50 text-teal-700 border border-teal-200 px-2 py-0.5 rounded font-mono font-bold">
                        DICOM Viewer Ready
                      </span>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-900">
                          {isEn ? 'BPJS & SATUSEHAT Bridging' : 'Bridging BPJS & SATUSEHAT'}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {isEn ? 'VClaim Verification, SEP & FHIR R4' : 'VClaim, Antrol JKN & FHIR R4'}
                        </div>
                      </div>
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-mono font-bold">
                        {isEn ? 'Connected' : 'Terhubung'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-slate-50 p-3 border-t border-slate-200 text-[10px] text-slate-500 flex items-center justify-between gap-2">
                <span>
                  {isEn
                    ? 'Synthetic data for architecture demo.'
                    : 'Data sintetis untuk demonstrasi arsitektur.'}
                </span>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={() => onNavigate('medikahis')}
                    className="text-sky-700 hover:text-sky-800 font-bold"
                  >
                    MedikaHIS →
                  </button>
                  <button
                    onClick={() => onNavigate('medikalab')}
                    className="text-teal-700 hover:text-teal-800 font-bold"
                  >
                    MedikaLAB →
                  </button>
                  <button
                    onClick={() => onNavigate('medikaenviro')}
                    className="text-emerald-700 hover:text-emerald-800 font-bold"
                  >
                    Enviro →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
