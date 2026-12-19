import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ArrowRight,
  Layers,
  ShieldCheck,
  Monitor,
  Smartphone,
  Sparkles,
  FileText,
  Stethoscope,
  BedDouble,
  Pill,
  FlaskConical,
  CreditCard,
  TrendingUp,
  UserCheck,
  ZoomIn,
  X,
  Activity,
  HeartPulse,
  ClipboardList,
} from 'lucide-react';
import {
  MEDIKAHIS_LOGO,
  getMedikaHisPresets,
  getMedikaHisCoreModules,
  getMedikaHisHighlights,
  getMedikaHisFlyers,
} from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface MedikaHisSectionProps {
  onOpenDemoRequest: (presetLabel?: string) => void;
  onNavigateContact: () => void;
}

export const MedikaHisSection: React.FC<MedikaHisSectionProps> = ({
  onOpenDemoRequest,
}) => {
  const { language, isEn } = useLanguage();
  const [activeTab, setActiveTab] = useState<'presets' | 'modules' | 'gallery'>('presets');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('type-b');
  const [zoomedFlyer, setZoomedFlyer] = useState<{ image: string; title: string; desc: string } | null>(null);

  const presets = getMedikaHisPresets(language);
  const coreModules = getMedikaHisCoreModules(language);
  const highlights = getMedikaHisHighlights(language);
  const flyers = getMedikaHisFlyers(language);

  const selectedPreset = presets.find((p) => p.id === selectedPresetId) || presets[1];

  const getModuleIcon = (id: string) => {
    switch (id) {
      case 'reg':
        return <UserCheck className="w-5 h-5 text-sky-600" />;
      case 'rme':
        return <FileText className="w-5 h-5 text-teal-600" />;
      case 'rajal-igd':
        return <Stethoscope className="w-5 h-5 text-rose-600" />;
      case 'ranap':
        return <BedDouble className="w-5 h-5 text-blue-600" />;
      case 'farmasi':
        return <Pill className="w-5 h-5 text-emerald-600" />;
      case 'penunjang':
        return <FlaskConical className="w-5 h-5 text-teal-600" />;
      case 'billing':
        return <CreditCard className="w-5 h-5 text-amber-600" />;
      case 'akuntansi':
        return <TrendingUp className="w-5 h-5 text-violet-600" />;
      default:
        return <Building2 className="w-5 h-5 text-sky-600" />;
    }
  };

  const getHighlightIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <ClipboardList className="w-5 h-5 text-teal-600" />;
      case 1:
        return <HeartPulse className="w-5 h-5 text-rose-600" />;
      case 2:
        return <Pill className="w-5 h-5 text-emerald-600" />;
      default:
        return <Activity className="w-5 h-5 text-sky-600" />;
    }
  };

  const complianceItems = isEn
    ? [
        'Permenkes No. 24/2022 (EMR)',
        'SATUSEHAT Kemenkes (FHIR R4)',
        'BPJS VClaim, Antrol JKN & INA-CBG',
        'STARKES Accreditation Ready',
      ]
    : [
        'Permenkes No. 24/2022 (RME)',
        'Bridging SATUSEHAT FHIR R4',
        'BPJS VClaim, Antrol & INA-CBG',
        'Siap Akreditasi STARKES',
      ];

  return (
    <section
      id="medikahis-section"
      className="py-24 bg-slate-50/70 text-slate-800 relative overflow-hidden border-b border-slate-200"
    >
      {/* Subtle Background Accents */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-sky-50/70 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with Official MedikaHIS Logo */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2 bg-white rounded-2xl border border-slate-200 shadow-xs inline-flex items-center">
                <img
                  src={MEDIKAHIS_LOGO}
                  alt="MedikaHIS Hospital Information System"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/90 border border-sky-200 text-sky-900 text-[11px] font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>
                  {isEn
                    ? 'OFFICIAL E-CATALOG PRODUCT • INTEGRATED SIMRS'
                    : 'PRODUK E-KATALOG RESMI • SIMRS TERINTEGRASI'}
                </span>
              </div>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              {isEn ? (
                <>
                  One SIMRS for{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-teal-600">
                    Type A, B, C, D & D Pratama Hospitals
                  </span>
                </>
              ) : (
                <>
                  Satu SIMRS untuk{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-teal-600">
                    RS Tipe A, B, C, D & D Pratama
                  </span>
                </>
              )}
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              {isEn
                ? 'MedikaHIS is a real-time Web & Mobile Hospital Management Information System by PT. Intech Multi Solusi with automatic module presets matching Ministry of Health classifications, seamlessly bridged to SATUSEHAT Kemenkes and BPJS Kesehatan.'
                : 'MedikaHIS adalah Sistem Informasi Manajemen Rumah Sakit (SIMRS) berbasis Web & Mobile real-time dari PT. Intech Multi Solusi dengan preset modul otomatis sesuai klasifikasi Kemenkes RI, terintegrasi SATUSEHAT Kemenkes dan BPJS Kesehatan.'}
            </p>
          </div>

          {/* Responsive Web & Mobile Badges */}
          <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 shadow-xs text-xs font-bold text-slate-700">
              <Monitor className="w-4 h-4 text-sky-600" />
              <span>{isEn ? 'Live Executive Web App' : 'Web App & Dashboard BOR'}</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 shadow-xs text-xs font-bold text-slate-700">
              <Smartphone className="w-4 h-4 text-teal-600" />
              <span>{isEn ? 'Responsive Mobile Ready' : 'Responsif Web & Mobile'}</span>
            </div>
          </div>
        </div>

        {/* Compliance Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {complianceItems.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-teal-200/80 shadow-xs text-xs font-bold text-teal-900"
            >
              <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-8 text-xs font-bold">
          <button
            onClick={() => setActiveTab('presets')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'presets'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isEn ? 'Hospital Type Presets (A–D Pratama)' : 'Preset Mode Tipe RS (A–D Pratama)'}</span>
          </button>
          <button
            onClick={() => setActiveTab('modules')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'modules'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>{isEn ? 'Core & Clinical Modules' : 'Modul Inti, Klinis & Penunjang'}</span>
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'gallery'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span>{isEn ? 'Live UI & Official Flyers' : 'Tampilan Real Aplikasi & Brosur'}</span>
          </button>
        </div>

        {/* TAB 1: Hospital Type Presets */}
        {activeTab === 'presets' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {presets.map((preset) => {
                const isSelected = preset.id === selectedPresetId;
                const percent = Math.round((preset.moduleCount / preset.totalModules) * 100);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedPresetId(preset.id)}
                    className={`text-left p-5 rounded-2xl bg-white border transition-all flex flex-col justify-between ${
                      isSelected
                        ? `${preset.borderClass} shadow-lg -translate-y-0.5`
                        : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${preset.badgeClass}`}
                        >
                          {preset.label}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                        )}
                      </div>

                      <div>
                        <div className="text-base font-black text-slate-900 font-mono">
                          {preset.bedCapacity}
                        </div>
                        <div className="text-[11px] font-bold text-teal-700 mt-0.5">
                          {preset.activeModules}
                        </div>
                      </div>

                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${preset.accentClass}`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>

                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {preset.shortDesc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <span
                        className={`block w-full text-center py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                          isSelected
                            ? preset.accentClass
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {isSelected
                          ? isEn
                            ? 'Selected Preset'
                            : 'Mode Aktif'
                          : isEn
                          ? 'View Preset'
                          : 'Lihat Detail'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Preset Detail Panel */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`text-xs font-extrabold px-3 py-1 rounded-full border ${selectedPreset.badgeClass}`}
                    >
                      {selectedPreset.label}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {selectedPreset.bedCapacity}
                    </span>
                    <span className="text-xs font-mono font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-lg">
                      {selectedPreset.activeModules}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900">
                    {isEn
                      ? `Recommended Module Scope for ${selectedPreset.label}`
                      : `Cakupan Modul Standar ${selectedPreset.label}`}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedPreset.detailDesc}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedPreset.includedTags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 flex flex-col gap-2.5">
                  <button
                    onClick={() => onOpenDemoRequest(selectedPreset.label)}
                    className="px-6 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <span>
                      {isEn
                        ? `Request ${selectedPreset.label} Demo`
                        : `Jadwalkan Demo ${selectedPreset.label}`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-[10px] text-slate-500 text-center">
                    {isEn
                      ? 'Modules can be toggled per hospital without affecting others'
                      : 'Modul dapat disesuaikan tanpa mengubah konfigurasi RS lain'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Core Modules & Clinical Highlights */}
        {activeTab === 'modules' && (
          <div className="space-y-10">
            {/* 8 Core Modules Grid (Flyer 3) */}
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-5">
                {isEn
                  ? '8 Integrated Core Modules'
                  : '8 Modul Utama MedikaHIS SIMRS'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {coreModules.map((mod) => (
                  <div
                    key={mod.id}
                    className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-sky-500 hover:shadow-md transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      {getModuleIcon(mod.id)}
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 mb-1">
                      {mod.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Featured Live UI Modules (Flyer 2) */}
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-5">
                {isEn
                  ? 'Featured Clinical, Support & Quality Modules'
                  : 'Sorotan Modul Klinis, Penunjang & Mutu'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {highlights.map((hl, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-teal-500 hover:shadow-md transition-all flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                      {getHighlightIcon(idx)}
                    </div>
                    <div className="space-y-1.5">
                      <span className="inline-block text-[10px] font-mono font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">
                        {hl.badge}
                      </span>
                      <h4 className="text-base font-extrabold text-slate-900">
                        {hl.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {hl.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Official Flyers & Real App UI Gallery */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {flyers.map((flyer) => (
              <div
                key={flyer.id}
                onClick={() =>
                  setZoomedFlyer({
                    image: flyer.image,
                    title: flyer.title,
                    desc: flyer.desc,
                  })
                }
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-sky-500 transition-all cursor-pointer group flex flex-col"
              >
                <div className="relative overflow-hidden bg-slate-100 aspect-square">
                  <img
                    src={flyer.image}
                    alt={flyer.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/25 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3.5 py-2 bg-white/95 rounded-full text-xs font-bold text-slate-900 shadow-lg flex items-center gap-1.5">
                      <ZoomIn className="w-3.5 h-3.5 text-sky-600" />
                      {isEn ? 'Enlarge Flyer' : 'Perbesar Brosur'}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <span className="inline-block text-[10px] font-mono font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded mb-2">
                      {flyer.tag}
                    </span>
                    <h4 className="font-extrabold text-sm text-slate-900 leading-snug mb-1.5">
                      {flyer.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {flyer.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Always-Visible Compact Flyer Preview Strip when not on gallery tab */}
        {activeTab !== 'gallery' && (
          <div className="mt-10 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  {isEn
                    ? 'MedikaHIS Official Application Preview'
                    : 'Tampilan Real Aplikasi MedikaHIS'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isEn
                    ? 'Click any flyer below to inspect the live dashboard, hospital type presets, and real clinical screens.'
                    : 'Klik brosur di bawah untuk melihat detail dashboard eksekutif, preset tipe RS, dan modul klinis secara penuh.'}
                </p>
              </div>
              <button
                onClick={() => onOpenDemoRequest(selectedPreset.label)}
                className="px-5 py-2.5 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs rounded-xl transition-colors inline-flex items-center gap-2 shrink-0 self-start sm:self-auto"
              >
                <span>{isEn ? 'Schedule MedikaHIS Demo' : 'Jadwalkan Demo MedikaHIS'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {flyers.map((flyer) => (
                <button
                  key={flyer.id}
                  type="button"
                  onClick={() =>
                    setZoomedFlyer({
                      image: flyer.image,
                      title: flyer.title,
                      desc: flyer.desc,
                    })
                  }
                  className="text-left rounded-2xl border border-slate-200 overflow-hidden hover:border-sky-500 hover:shadow-md transition-all group bg-slate-50"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={flyer.image}
                      alt={flyer.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/70 text-white backdrop-blur-xs">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-3.5">
                    <div className="text-[10px] font-mono font-bold text-sky-700 mb-0.5">
                      {flyer.tag}
                    </div>
                    <div className="text-xs font-extrabold text-slate-900 line-clamp-1">
                      {flyer.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal for Enlarged Flyer */}
      {zoomedFlyer && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomedFlyer(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-4 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  {zoomedFlyer.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{zoomedFlyer.desc}</p>
              </div>
              <button
                onClick={() => setZoomedFlyer(null)}
                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
                aria-label="Close flyer preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
              <img
                src={zoomedFlyer.image}
                alt={zoomedFlyer.title}
                className="w-full h-auto object-contain max-h-[70vh] mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
