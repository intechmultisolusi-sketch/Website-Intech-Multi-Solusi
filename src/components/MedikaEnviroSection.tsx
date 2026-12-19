import React, { useState } from 'react';
import {
  Leaf,
  Droplets,
  Waves,
  FlaskConical,
  Utensils,
  Factory,
  CheckCircle2,
  ArrowRight,
  ZoomIn,
  X,
  ClipboardCheck,
  Thermometer,
  Clock,
  ShieldCheck,
  FileSpreadsheet,
  Sparkles,
} from 'lucide-react';
import {
  MEDIKAENVIRO_LOGO,
  getMedikaEnviroStages,
  getMedikaEnviroSampleTypes,
  getMedikaEnviroParameters,
  getMedikaEnviroScreens,
} from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface MedikaEnviroSectionProps {
  onOpenDemoRequest: () => void;
  onNavigateContact: () => void;
}

export const MedikaEnviroSection: React.FC<MedikaEnviroSectionProps> = ({
  onOpenDemoRequest,
}) => {
  const { language, isEn } = useLanguage();
  const [activeTab, setActiveTab] = useState<'overview' | 'parameters' | 'screens'>('overview');
  const [zoomedScreen, setZoomedScreen] = useState<{
    image: string;
    title: string;
    desc: string;
  } | null>(null);

  const stages = getMedikaEnviroStages(language);
  const sampleTypes = getMedikaEnviroSampleTypes(language);
  const parameters = getMedikaEnviroParameters(language);
  const screens = getMedikaEnviroScreens(language);

  const getSampleIcon = (id: string) => {
    switch (id) {
      case 'air-minum':
        return <Droplets className="w-5 h-5 text-sky-600" />;
      case 'air-limbah':
        return <Factory className="w-5 h-5 text-amber-600" />;
      case 'air-sungai':
        return <Waves className="w-5 h-5 text-teal-600" />;
      case 'air-tanah':
        return <FlaskConical className="w-5 h-5 text-emerald-600" />;
      case 'air-kolam':
        return <Droplets className="w-5 h-5 text-cyan-600" />;
      case 'pangan':
        return <Utensils className="w-5 h-5 text-rose-600" />;
      default:
        return <Leaf className="w-5 h-5 text-emerald-600" />;
    }
  };

  const kpiCards = isEn
    ? [
        { label: 'Total Samples', desc: 'All registered specimens', value: '12', tone: 'bg-indigo-50/70 border-indigo-200/80 text-indigo-900' },
        { label: 'Active Preparation', desc: 'Conditioning & check-in', value: '18', tone: 'bg-emerald-50/80 border-emerald-200/80 text-emerald-900' },
        { label: 'Active Testing', desc: 'In analytical processing', value: '10', tone: 'bg-violet-50/70 border-violet-200/80 text-violet-900' },
        { label: 'Pending Sign-off', desc: 'Awaiting authentication', value: '10', tone: 'bg-amber-50/80 border-amber-200/80 text-amber-900' },
        { label: 'Overdue (TAT)', desc: 'Past SLA deadline', value: '3', tone: 'bg-rose-50/80 border-rose-200/80 text-rose-700' },
      ]
    : [
        { label: 'Total Sampel', desc: 'Semua sampel terdaftar', value: '12', tone: 'bg-indigo-50/70 border-indigo-200/80 text-indigo-900' },
        { label: 'Preparasi Aktif', desc: 'Sedang dalam preparasi', value: '18', tone: 'bg-emerald-50/80 border-emerald-200/80 text-emerald-900' },
        { label: 'Pengujian Aktif', desc: 'Sedang proses pengujian', value: '10', tone: 'bg-violet-50/70 border-violet-200/80 text-violet-900' },
        { label: 'Menunggu Autentikasi', desc: 'Antrean pengesahan hasil', value: '10', tone: 'bg-amber-50/80 border-amber-200/80 text-amber-900' },
        { label: 'Melewati Batas (TAT)', desc: 'Melewati batas penanganan', value: '3', tone: 'bg-rose-50/80 border-rose-200/80 text-rose-700' },
      ];

  const sampleMetaHighlights = isEn
    ? [
        { label: 'Client & Sampling Site', value: 'PDAM / Intake / Industrial IPAL / Borehole' },
        { label: 'Containers & Volume', value: 'Bottle count & total sample volume (e.g. 1000 mL)' },
        { label: 'Receiving Temp & Condition', value: '7 °C • Good / Unqualified (TMS) screening' },
        { label: 'Preservative & Traceability', value: 'HNO₃ preservation log, sampler ID & timestamp' },
      ]
    : [
        { label: 'Pelanggan & Lokasi Sampling', value: 'PDAM / Intake / IPAL Industri / Sumur Bor' },
        { label: 'Jumlah Botol & Volume', value: 'Pencatatan jumlah botol & total volume (mis. 1000 mL)' },
        { label: 'Suhu Terima & Kondisi', value: '7 °C • Pemeriksaan Baik / Tidak Memenuhi Syarat (TMS)' },
        { label: 'Pengawet & Keterlacakan', value: 'Log pengawet HNO₃, petugas pengambil & waktu sampling' },
      ];

  return (
    <section
      id="medikaenviro-section"
      className="py-24 bg-gradient-to-b from-emerald-50/40 via-white to-white text-slate-800 relative overflow-hidden border-b border-slate-200"
    >
      {/* Subtle decorative gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-50/50 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with Official MedikaEnviro Logo */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2 bg-white rounded-2xl border border-emerald-200 shadow-xs inline-flex items-center">
                <img
                  src={MEDIKAENVIRO_LOGO}
                  alt="MedikaEnviro Environmental Chemistry"
                  className="h-9 sm:h-11 w-auto object-contain"
                />
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-bold tracking-wide shadow-xs">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  {isEn
                    ? 'ENVIRONMENTAL CHEMISTRY MODULE • MEDIKALAB ECOSYSTEM'
                    : 'MODUL KIMIA LINGKUNGAN • EKOSISTEM MEDIKALAB'}
                </span>
              </div>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              {isEn ? (
                <>
                  Digitalizing{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                    Environmental Chemistry Testing
                  </span>
                </>
              ) : (
                <>
                  Digitalisasi Laboratorium{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                    Kimia Lingkungan Terpadu
                  </span>
                </>
              )}
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              {isEn
                ? 'MedikaEnviro is an environmental chemistry module built to streamline testing workflows for drinking water, wastewater, river water, groundwater, swimming pools, and food products—from sample registration and SNI parameter entry to authenticated LHU reporting.'
                : 'MedikaEnviro adalah modul Kimia Lingkungan dari PT. Intech Multi Solusi untuk mengelola seluruh pengujian sampel air minum, air limbah, air sungai, air tanah, air kolam renang, hingga pangan—mulai dari registrasi, preparasi, analisis parameter SNI, validasi, autentikasi, hingga cetak Laporan Hasil Uji (LHU).'}
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-emerald-200 shadow-xs text-xs font-bold text-emerald-900">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>{isEn ? 'Live TAT & SLA Alerts' : 'Monitoring TAT & SLA Otomatis'}</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-teal-200 shadow-xs text-xs font-bold text-teal-900">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>{isEn ? 'SNI & Quality Threshold Ready' : 'Standar Uji SNI & Baku Mutu'}</span>
            </div>
          </div>
        </div>

        {/* 6-Stage Real App Workflow Bar */}
        <div className="bg-teal-900 text-white rounded-3xl p-5 sm:p-6 mb-10 shadow-md">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <span className="text-[11px] font-mono uppercase tracking-wider text-teal-200 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>
                {isEn
                  ? '6 Integrated Testing Workflow Stages'
                  : '6 Tahapan Alur Kerja MedikaEnviro'}
              </span>
            </span>
            <span className="text-[10px] font-mono bg-white/10 px-2.5 py-0.5 rounded-full text-teal-100">
              {isEn ? 'End-to-End Traceability' : 'Keterlacakan Penuh (Chain of Custody)'}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {stages.map((st) => (
              <div
                key={st.step}
                className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-2xl p-3.5 transition-colors"
              >
                <div className="text-[10px] font-mono font-bold text-emerald-300 mb-1">
                  {st.step}
                </div>
                <div className="text-xs font-extrabold text-white mb-1">{st.title}</div>
                <p className="text-[10px] text-teal-100/90 leading-snug">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-8 text-xs font-bold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'overview'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Leaf className="w-3.5 h-3.5" />
            <span>{isEn ? 'Sample Types & Capabilities' : 'Jenis Sampel & Kapabilitas'}</span>
          </button>
          <button
            onClick={() => setActiveTab('parameters')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'parameters'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>{isEn ? 'Sample Detail & SNI Parameters' : 'Detail Sampel & Parameter SNI'}</span>
          </button>
          <button
            onClick={() => setActiveTab('screens')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'screens'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span>{isEn ? 'Real Application Screenshots' : 'Tampilan Real Aplikasi'}</span>
          </button>
        </div>

        {/* TAB 1: Overview & Sample Types */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Mirror KPI Summary Strip from real app */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {kpiCards.map((kpi, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl border p-4 ${kpi.tone} shadow-xs`}
                >
                  <div className="text-xs font-extrabold">{kpi.label}</div>
                  <div className="text-[10px] opacity-75 mb-2">{kpi.desc}</div>
                  <div className="text-2xl font-black font-mono">{kpi.value}</div>
                </div>
              ))}
            </div>

            {/* 6 Supported Sample Categories */}
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-4">
                {isEn
                  ? 'Supported Environmental & Food Sample Types'
                  : 'Kategori Sampel Uji Kimia Lingkungan'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {sampleTypes.map((sample) => (
                  <div
                    key={sample.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                        {getSampleIcon(sample.id)}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900 mb-0.5">
                          {sample.name}
                        </h4>
                        <p className="text-xs text-slate-500">{sample.example}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                      TAT {sample.tat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Metadata & Compliance Card */}
            <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {sampleMetaHighlights.map((m, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200/80 space-y-1">
                    <div className="text-[11px] font-bold text-emerald-800 flex items-center gap-1.5">
                      {idx === 2 ? (
                        <Thermometer className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <ClipboardCheck className="w-3.5 h-3.5 text-emerald-600" />
                      )}
                      <span>{m.label}</span>
                    </div>
                    <div className="text-xs text-slate-600">{m.value}</div>
                  </div>
                ))}
              </div>
              <div className="shrink-0">
                <button
                  onClick={onOpenDemoRequest}
                  className="w-full lg:w-auto px-6 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>
                    {isEn ? 'Request MedikaEnviro Demo' : 'Jadwalkan Demo MedikaEnviro'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Parameter Testing Preview */}
        {activeTab === 'parameters' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 bg-emerald-50/60 border-b border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    LAB240515-001
                  </span>
                  <span className="text-[11px] font-bold text-slate-600">
                    {isEn ? 'Example: Drinking Water (PDAM Intake)' : 'Contoh: Air Minum (Intake PDAM)'}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900">
                  {isEn
                    ? 'Structured Environmental Parameter Testing Sheet'
                    : 'Tabel Input Parameter Uji Kimia Lingkungan'}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  {isEn
                    ? 'Preservative: HNO₃ • Received Temp: 7 °C • Volume: 1000 mL (2 Bottles) • Condition: Good'
                    : 'Pengawet: HNO₃ • Suhu Terima: 7 °C • Volume: 1000 mL (2 Botol) • Kondisi: Baik'}
                </p>
              </div>
              <button
                onClick={onOpenDemoRequest}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl transition-colors shrink-0 self-start sm:self-auto"
              >
                {isEn ? 'Customize Parameters' : 'Kustomisasi Parameter'}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px]">
                    <th className="py-3.5 px-5">{isEn ? 'Parameter' : 'Parameter'}</th>
                    <th className="py-3.5 px-5">{isEn ? 'Test Method' : 'Metode Uji'}</th>
                    <th className="py-3.5 px-5">{isEn ? 'Input Type' : 'Format Input'}</th>
                    <th className="py-3.5 px-5">{isEn ? 'Unit' : 'Satuan'}</th>
                    <th className="py-3.5 px-5">{isEn ? 'Max Threshold' : 'Batas Maksimum'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {parameters.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-5 font-bold text-slate-900">{row.parameter}</td>
                      <td className="py-3.5 px-5 font-mono text-teal-800 font-semibold">{row.method}</td>
                      <td className="py-3.5 px-5">
                        <span className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-lg font-medium border border-slate-200">
                          {row.inputType}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 font-mono text-slate-600">{row.unit}</td>
                      <td className="py-3.5 px-5 font-bold text-emerald-800">{row.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-500 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {isEn
                  ? 'Parameters, units, reference methods (SNI / APHA / ISO), and regulatory limits can be fully customized for your laboratory scope.'
                  : 'Seluruh daftar parameter, satuan, metode uji (SNI / APHA / ISO), dan batas baku mutu dapat dikonfigurasi penuh sesuai ruang lingkup akreditasi laboratorium Anda.'}
              </span>
            </div>
          </div>
        )}

        {/* TAB 3: Full Screenshots Gallery */}
        {activeTab === 'screens' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {screens.map((screen) => (
              <div
                key={screen.id}
                onClick={() =>
                  setZoomedScreen({
                    image: screen.image,
                    title: screen.title,
                    desc: screen.desc,
                  })
                }
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-500 transition-all cursor-pointer group flex flex-col"
              >
                <div className="relative overflow-hidden bg-slate-100 aspect-[16/10]">
                  <img
                    src={screen.image}
                    alt={screen.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3.5 py-2 bg-white/95 rounded-full text-xs font-bold text-slate-900 shadow-lg flex items-center gap-1.5">
                      <ZoomIn className="w-3.5 h-3.5 text-emerald-600" />
                      {isEn ? 'Enlarge Screen' : 'Perbesar Tampilan'}
                    </span>
                  </div>
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="inline-block text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                    {screen.tag}
                  </span>
                  <h4 className="font-extrabold text-sm text-slate-900">{screen.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{screen.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Always-Visible Compact Real UI Preview Strip when not on screens tab */}
        {activeTab !== 'screens' && (
          <div className="mt-10 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  {isEn
                    ? 'MedikaEnviro Real Application Preview'
                    : 'Tampilan Real Aplikasi MedikaEnviro'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isEn
                    ? 'Click any screen below to inspect the live registration dashboard and SNI parameter input interface.'
                    : 'Klik gambar di bawah untuk memperbesar dashboard registrasi sampel dan form input parameter uji SNI.'}
                </p>
              </div>
              <button
                onClick={() => setActiveTab('screens')}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors shrink-0 self-start sm:self-auto"
              >
                {isEn ? 'View Full Gallery' : 'Lihat Galeri Lengkap'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {screens.map((screen) => (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() =>
                    setZoomedScreen({
                      image: screen.image,
                      title: screen.title,
                      desc: screen.desc,
                    })
                  }
                  className="text-left rounded-2xl border border-slate-200 overflow-hidden hover:border-emerald-500 hover:shadow-md transition-all group bg-slate-50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={screen.image}
                      alt={screen.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-slate-900/70 text-white backdrop-blur-xs">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-3.5">
                    <div className="text-[10px] font-mono font-bold text-emerald-700 mb-0.5">
                      {screen.tag}
                    </div>
                    <div className="text-xs font-extrabold text-slate-900 line-clamp-1">
                      {screen.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal for Screenshots */}
      {zoomedScreen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomedScreen(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-4 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  {zoomedScreen.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{zoomedScreen.desc}</p>
              </div>
              <button
                onClick={() => setZoomedScreen(null)}
                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
                aria-label="Close screenshot preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
              <img
                src={zoomedScreen.image}
                alt={zoomedScreen.title}
                className="w-full h-auto object-contain max-h-[72vh] mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
