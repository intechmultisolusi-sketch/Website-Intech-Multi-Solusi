import React from 'react';
import { Building2, Target, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import {
  getCompanyInfo,
  getWhyChooseUs,
  getWorkingProcess,
  INTECH_LOGO,
} from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface AboutUsSectionProps {
  onNavigateContact: () => void;
  isStandalonePage?: boolean;
}

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({
  onNavigateContact,
}) => {
  const { language, isEn } = useLanguage();
  const companyInfo = getCompanyInfo(language);
  const whyChooseUs = getWhyChooseUs(language);
  const workingProcess = getWorkingProcess(language);

  return (
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="p-2 bg-slate-50 border border-slate-200 rounded-xl shadow-xs inline-flex">
                <img src={INTECH_LOGO} alt="PT. Intech Multi Solusi Logo" className="h-9 w-auto object-contain" />
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                <span>{isEn ? 'Official Company Profile' : 'Profil Resmi Perusahaan'}</span>
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              PT. Intech Multi Solusi
            </h2>

            <p className="text-base text-slate-700 leading-relaxed font-normal">
              {companyInfo.aboutSummary}
            </p>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-mono font-bold text-sky-700 uppercase tracking-wider block">
                Brand Statement:
              </span>
              <p className="text-sm font-semibold text-slate-900 italic">“{companyInfo.brandStatement}”</p>
              <div className="text-xs text-slate-500 pt-1">Positioning: {companyInfo.positioning}</div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onNavigateContact}
                className="px-6 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-2"
              >
                <span>{isEn ? 'Contact Our Management' : 'Hubungi Manajemen Kami'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-sky-50 via-white to-white text-slate-800 p-8 rounded-3xl border border-sky-200 shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-xs">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {isEn ? 'Company Vision' : 'Visi Perusahaan'}
              </h3>
              <blockquote className="text-sm text-slate-700 leading-relaxed border-l-4 border-sky-600 pl-4 py-1 italic font-semibold">
                “{companyInfo.vision}”
              </blockquote>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-600" />
                <span>
                  {isEn ? 'Brand Character' : 'Karakter Brand PT. Intech Multi Solusi'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
                <span className="flex items-center gap-1.5 font-medium"><CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Professional</span>
                <span className="flex items-center gap-1.5 font-medium"><CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Innovative</span>
                <span className="flex items-center gap-1.5 font-medium"><CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Reliable</span>
                <span className="flex items-center gap-1.5 font-medium"><CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Healthcare-focused</span>
                <span className="flex items-center gap-1.5 font-medium"><CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Technology-driven</span>
                <span className="flex items-center gap-1.5 font-medium"><CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Customer-centric</span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold text-sky-600 uppercase tracking-wider block mb-1">
              {isEn ? 'Culture Foundation' : 'Fondasi Budaya Kerja'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {isEn ? 'Core Values' : 'Nilai-Nilai Perusahaan'}
            </h3>
            <p className="text-xs text-slate-600 mt-2">
              {isEn
                ? 'Guiding principles behind our engineering craft, communication, and client delivery.'
                : 'Prinsip yang menjiwai seluruh rekayasa kode, komunikasi tim, dan pendampingan implementasi bagi klien kami.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyInfo.coreValues.map((val, idx) => (
              <div
                key={idx}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-200/90 hover:border-sky-500 hover:bg-white hover:shadow-md transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-sky-600">0{idx + 1}</span>
                  <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-sky-500 transition-colors"></div>
                </div>
                <h4 className="font-extrabold text-base text-slate-900 group-hover:text-sky-600 transition-colors">
                  {val.name}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-50 text-slate-800 border border-slate-200 shadow-sm">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold text-teal-700 uppercase tracking-wider block mb-1">
              {isEn ? 'Differentiation & Strength' : 'Diferensiasi & Keunggulan'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {isEn ? 'Why Choose PT. Intech Multi Solusi?' : 'Mengapa Memilih PT. Intech Multi Solusi?'}
            </h3>
            <p className="text-xs text-slate-600 mt-2">
              {isEn
                ? 'Deep focus on clinical workflows backed by proven systems engineering.'
                : 'Fokus mendalam pada proses kerja klinis dan keahlian rekayasa sistem yang teruji.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-teal-500 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 border border-teal-200 flex items-center justify-center font-mono font-bold text-xs mb-3">
                    {idx + 1}
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{item.desc}</p>
                </div>
                <div className="text-[10px] text-teal-700 font-mono flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{isEn ? 'Service Commitment' : 'Komitmen Layanan'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Working Process */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold text-sky-600 uppercase tracking-wider block mb-1">
              {isEn ? 'Delivery Methodology' : 'Metodologi Pelaksanaan Proyek'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Our Working Process
            </h3>
            <p className="text-xs text-slate-600 mt-2">
              {isEn
                ? 'Seven structured stages ensuring safe, orderly transitions without disrupting medical care.'
                : 'Tujuh langkah terstruktur untuk memastikan transisi sistem berjalan tertib, aman, dan tanpa disrupsi pada layanan medis.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workingProcess.map((wp, idx) => (
              <div
                key={idx}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-200 relative flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-black font-mono text-sky-600 block mb-2">{wp.step}</span>
                  <h4 className="font-extrabold text-sm text-slate-900 mb-2">{wp.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{wp.description}</p>
                </div>
                <div className="pt-3 border-t border-slate-200/80 space-y-1">
                  <span className="text-[9px] uppercase font-bold text-slate-400 font-mono block">
                    {isEn ? 'Deliverables:' : 'Output Kerja:'}
                  </span>
                  {wp.deliverables.map((del, dIdx) => (
                    <div key={dIdx} className="text-[11px] text-slate-700 flex items-center gap-1.5 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-600"></span>
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
