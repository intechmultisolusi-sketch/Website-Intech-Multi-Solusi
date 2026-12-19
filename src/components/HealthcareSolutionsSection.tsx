import React, { useState } from 'react';
import {
  Building2,
  FlaskConical,
  Activity,
  FileText,
  MonitorCheck,
  Cpu,
  Share2,
  BarChart3,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  Leaf,
} from 'lucide-react';
import { getHealthcareSolutions, HealthcareSolution } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface HealthcareSolutionsSectionProps {
  onSelectSolution: (solution: HealthcareSolution) => void;
  onNavigate: (page: string) => void;
}

export const HealthcareSolutionsSection: React.FC<HealthcareSolutionsSectionProps> = ({
  onSelectSolution,
  onNavigate,
}) => {
  const { language, isEn } = useLanguage();
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const solutions = getHealthcareSolutions(language);

  const filteredSolutions = solutions.filter((sol) => {
    if (filterCategory === 'all') return true;
    if (filterCategory === 'core') return sol.category === 'core' || sol.category === 'clinical';
    if (filterCategory === 'lab') return sol.category === 'lab' || sol.id === 'device-integration';
    if (filterCategory === 'integration') return sol.category === 'integration';
    if (filterCategory === 'analytics') return sol.category === 'analytics';
    return true;
  });

  const getIcon = (id: string) => {
    switch (id) {
      case 'his':
        return <Building2 className="w-6 h-6" />;
      case 'medikalab':
        return <FlaskConical className="w-6 h-6" />;
      case 'medikaenviro':
        return <Leaf className="w-6 h-6" />;
      case 'ris':
        return <Activity className="w-6 h-6" />;
      case 'emr':
        return <FileText className="w-6 h-6" />;
      case 'pacs':
        return <MonitorCheck className="w-6 h-6" />;
      case 'device-integration':
        return <Cpu className="w-6 h-6" />;
      case 'interoperability':
        return <Share2 className="w-6 h-6" />;
      case 'analytics':
        return <BarChart3 className="w-6 h-6" />;
      default:
        return <Building2 className="w-6 h-6" />;
    }
  };

  return (
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-600"></span>
            {isEn ? 'Healthcare Solutions Catalog' : 'Katalog Solusi Layanan Kesehatan'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Healthcare Technology Built Around Your Needs
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {isEn
              ? 'We deliver integrated information systems and medical technology solutions—including MedikaHIS, MedikaLAB, and MedikaEnviro—to build connected, efficient, data-driven healthcare and laboratory operations.'
              : 'Kami menghadirkan solusi sistem informasi dan integrasi teknologi—termasuk MedikaHIS, MedikaLAB, dan MedikaEnviro—untuk membantu fasilitas kesehatan dan laboratorium membangun operasional yang lebih terhubung, efisien, dan berbasis data.'}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: isEn ? 'All Healthcare Solutions' : 'Semua Solusi Healthcare' },
            { id: 'core', label: isEn ? 'Hospital Core (MedikaHIS) & Clinical' : 'Sistem Inti RS (MedikaHIS) & Klinis' },
            { id: 'lab', label: isEn ? 'Labs & Environment (MedikaLAB & MedikaEnviro)' : 'Laboratorium & Lingkungan (MedikaLAB & MedikaEnviro)' },
            { id: 'integration', label: isEn ? 'Integration, PACS & Bridging' : 'Integrasi, PACS & Bridging' },
            { id: 'analytics', label: isEn ? 'Dashboard & Data Analytics' : 'Dashboard & Analitik Data' },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setFilterCategory(filter.id)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                filterCategory === filter.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSolutions.map((solution) => {
            const isMedikaHis = solution.id === 'his';
            const isMedikaLab = solution.id === 'medikalab';
            const isMedikaEnviro = solution.id === 'medikaenviro';
            const isDeviceInterfacing = solution.id === 'device-integration';

            return (
              <div
                key={solution.id}
                className={`rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between relative group ${
                  isMedikaHis
                    ? 'bg-gradient-to-b from-sky-50/70 to-white border-2 border-sky-500 shadow-md hover:shadow-xl hover:-translate-y-1'
                    : isMedikaLab
                    ? 'bg-gradient-to-b from-teal-50/60 to-white border-2 border-teal-500 shadow-md hover:shadow-xl hover:-translate-y-1'
                    : isMedikaEnviro
                    ? 'bg-gradient-to-b from-emerald-50/60 to-white border-2 border-emerald-500 shadow-md hover:shadow-xl hover:-translate-y-1'
                    : isDeviceInterfacing
                    ? 'bg-gradient-to-b from-sky-50/40 to-white border border-sky-300 hover:border-sky-500 hover:shadow-lg hover:-translate-y-1'
                    : 'bg-white border border-slate-200 hover:border-sky-500 hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                {/* Badges */}
                {solution.badge && (
                  <span
                    className={`absolute top-4 right-4 text-[9px] font-mono font-bold px-2 py-0.5 rounded shadow-xs ${
                      isMedikaEnviro
                        ? 'bg-emerald-600 text-white'
                        : isMedikaLab
                        ? 'bg-teal-600 text-white'
                        : 'bg-sky-600 text-white'
                    }`}
                  >
                    {solution.badge}
                  </span>
                )}

                <div>
                  {/* Product Logo (MedikaHIS / MedikaLAB / MedikaEnviro) OR Icon */}
                  {solution.logo ? (
                    <div
                      className={`h-12 mb-5 inline-flex items-center px-3 py-1.5 bg-white rounded-xl border shadow-xs ${
                        isMedikaHis
                          ? 'border-sky-200'
                          : isMedikaEnviro
                          ? 'border-emerald-200'
                          : 'border-teal-200'
                      }`}
                    >
                      <img
                        src={solution.logo}
                        alt={solution.logoAlt || solution.name}
                        className="h-8 w-auto max-w-[145px] object-contain"
                      />
                    </div>
                  ) : (
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors ${
                        isDeviceInterfacing
                          ? 'bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white'
                          : 'bg-slate-100 text-slate-700 group-hover:bg-sky-600 group-hover:text-white'
                      }`}
                    >
                      {getIcon(solution.id)}
                    </div>
                  )}

                  <h3 className="text-base font-extrabold text-slate-900 mb-2 leading-snug group-hover:text-sky-600 transition-colors">
                    {solution.name}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {solution.description}
                  </p>

                  {/* Highlights Bullets */}
                  <ul className="space-y-1.5 mb-6 text-[11px] text-slate-600">
                    {solution.detailedScope.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isMedikaEnviro
                              ? 'text-emerald-600'
                              : isMedikaLab
                              ? 'text-teal-600'
                              : 'text-sky-600'
                          }`}
                        />
                        <span className="line-clamp-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectSolution(solution)}
                    className={`text-xs font-bold flex items-center gap-1 transition-colors ${
                      isMedikaEnviro
                        ? 'text-emerald-700 hover:text-emerald-800'
                        : isMedikaLab
                        ? 'text-teal-700 hover:text-teal-800'
                        : 'text-sky-600 hover:text-sky-700'
                    }`}
                  >
                    <span>{isEn ? 'Learn More' : 'Pelajari Solusi'}</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  {solution.dedicatedPage && (
                    <button
                      onClick={() => onNavigate(solution.dedicatedPage!)}
                      className={`text-[10px] font-bold px-2 py-1 rounded transition-colors ${
                        isMedikaEnviro
                          ? 'text-emerald-700 bg-emerald-100 hover:bg-emerald-200'
                          : isMedikaLab
                          ? 'text-teal-700 bg-teal-100 hover:bg-teal-200'
                          : 'text-sky-700 bg-sky-100 hover:bg-sky-200'
                      }`}
                    >
                      {isEn ? 'Product Page' : 'Halaman Khusus'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Framing & Integrity Box */}
        <div className="mt-12 p-5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-slate-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-600"></span>
              {isEn
                ? 'Customization Around Real Healthcare Workflows'
                : 'Kustomisasi Berbasis Alur Nyata Fasilitas Kesehatan'}
            </div>
            <p className="text-xs text-slate-600 max-w-3xl">
              {isEn
                ? 'All modules above are built modularly. PT. Intech Multi Solusi engineers can tailor verification flows, medical summary templates, laboratory forms, and analyzer interfacing to your internal SOPs.'
                : 'Seluruh cakupan modul di atas dirancang modular. Tim rekayasa PT. Intech Multi Solusi dapat menyesuaikan alur verifikasi, template resume medis, formulir pengujian lab, dan interfacing perangkat sesuai regulasi internal faskes Anda.'}
            </p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs rounded-xl shrink-0 transition-colors flex items-center gap-2"
          >
            <span>{isEn ? 'Technical Consultation' : 'Konsultasi Teknis'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
