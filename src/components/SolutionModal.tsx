import React from 'react';
import { X, CheckCircle2, ArrowRight, Layers, Cpu, ShieldCheck } from 'lucide-react';
import { HealthcareSolution } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface SolutionModalProps {
  solution: HealthcareSolution | null;
  onClose: () => void;
  onConsult: (solutionName: string) => void;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({
  solution,
  onClose,
  onConsult,
}) => {
  const { isEn } = useLanguage();
  if (!solution) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-100 pb-5 mb-6 gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded border border-sky-100 uppercase">
                {solution.category}
              </span>
              {solution.badge && (
                <span className="text-[10px] font-mono font-bold bg-teal-600 text-white px-2 py-0.5 rounded">
                  {solution.badge}
                </span>
              )}
            </div>

            {solution.logo && (
              <div className="inline-flex items-center px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-200">
                <img
                  src={solution.logo}
                  alt={solution.logoAlt || solution.name}
                  className="h-9 w-auto object-contain"
                />
              </div>
            )}

            <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">
              {solution.name}
            </h2>
            <p className="text-xs text-sky-700 font-medium">{solution.tagline}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
          {solution.description}
        </p>

        <div className="space-y-3 mb-6">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-sky-600" />
            <span>
              {isEn ? 'Solution Scope & Module Capabilities:' : 'Ruang Lingkup Solusi & Kapabilitas Modul:'}
            </span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {solution.detailedScope.map((item, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>{isEn ? 'Key Operational Benefits:' : 'Manfaat bagi Fasilitas Kesehatan:'}</span>
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-600">
            {solution.keyBenefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0 mt-1.5"></span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {solution.interfaceProtocols && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 space-y-1.5 mb-6 text-xs">
            <span className="text-[10px] font-mono text-teal-800 uppercase font-bold flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-teal-600" />
              <span>
                {isEn
                  ? 'Supported Interface & Bridging Standards:'
                  : 'Standar Protokol Antarmuka yang Didukung:'}
              </span>
            </span>
            <div className="flex flex-wrap gap-2 pt-1">
              {solution.interfaceProtocols.map((proto, idx) => (
                <span
                  key={idx}
                  className="bg-white text-slate-700 font-semibold px-2.5 py-1 rounded-md text-[11px] font-mono border border-slate-200 shadow-xs"
                >
                  {proto}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[11px] text-slate-500 italic">
            {isEn
              ? '* All modules can be configured around your organization’s SOPs.'
              : '* Seluruh modul dapat dikonfigurasi menyesuaikan SOP instansi Anda.'}
          </span>
          <button
            onClick={() => {
              onClose();
              onConsult(solution.name);
            }}
            className="w-full sm:w-auto px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>{isEn ? 'Consult About This Solution' : 'Konsultasikan Kebutuhan Solusi Ini'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
