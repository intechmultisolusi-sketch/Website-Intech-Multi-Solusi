import React, { useState } from 'react';
import {
  Building2,
  FlaskConical,
  Stethoscope,
  Layers,
  Activity,
  Building,
  Pickaxe,
  HardHat,
  Factory,
  ArrowRight,
} from 'lucide-react';
import { getIndustriesServed } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface IndustriesSectionProps {
  onNavigateContact: () => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  onNavigateContact,
}) => {
  const { language, isEn } = useLanguage();
  const [activeTab, setActiveTab] = useState<'healthcare' | 'supporting'>('healthcare');
  const industries = getIndustriesServed(language);

  const healthcareIndustries = industries.filter((i) => i.category === 'healthcare');
  const supportingIndustries = industries.filter((i) => i.category === 'supporting');

  const getIndustryIcon = (id: string) => {
    switch (id) {
      case 'hospitals':
        return <Building2 className="w-5 h-5 text-sky-600" />;
      case 'clinical-labs':
        return <FlaskConical className="w-5 h-5 text-teal-600" />;
      case 'diagnostic-labs':
        return <Activity className="w-5 h-5 text-teal-600" />;
      case 'clinics':
        return <Stethoscope className="w-5 h-5 text-sky-600" />;
      case 'healthcare-groups':
        return <Layers className="w-5 h-5 text-sky-600" />;
      case 'medical-centers':
        return <Activity className="w-5 h-5 text-sky-600" />;
      case 'government':
        return <Building className="w-5 h-5 text-slate-700" />;
      case 'enterprise':
        return <Building2 className="w-5 h-5 text-slate-700" />;
      case 'energy-mining':
        return <Pickaxe className="w-5 h-5 text-slate-700" />;
      case 'construction':
        return <HardHat className="w-5 h-5 text-slate-700" />;
      case 'industrial':
        return <Factory className="w-5 h-5 text-slate-700" />;
      default:
        return <Building2 className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <section className="py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5 text-sky-600" />
            <span>{isEn ? 'Service Sectors & Ecosystem' : 'Sektor Layanan & Ekosistem Industri'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Industries We Serve
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {isEn
              ? 'PT. Intech Multi Solusi brings deep specialization to healthcare and diagnostics while delivering custom software and IT infrastructure across enterprise and government sectors.'
              : 'PT. Intech Multi Solusi menempatkan keahlian mendalam pada ekosistem kesehatan dan diagnostik, sekaligus menghadirkan rekayasa perangkat lunak dan infrastruktur IT untuk sektor enterprise dan pemerintahan di Indonesia.'}
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs inline-flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setActiveTab('healthcare')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'healthcare'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Stethoscope className="w-4 h-4" />
              <span>
                {isEn ? 'Primary Focus: Healthcare & Labs' : 'Prioritas Utama: Healthcare & Laboratorium'}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('supporting')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'supporting'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Building className="w-4 h-4" />
              <span>
                {isEn ? 'Enterprise & Other Industries' : 'Sektor Enterprise & Industri Lainnya'}
              </span>
            </button>
          </div>
        </div>

        {activeTab === 'healthcare' && (
          <div className="space-y-8">
            <div className="p-4 rounded-xl bg-sky-50/80 border border-sky-200/80 text-xs text-sky-900 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-sky-600 shrink-0"></span>
              <span>
                {isEn
                  ? 'Our primary engineering focus centers on hospital workflows, diagnostic laboratories, and seamless clinical data access.'
                  : 'Fokus utama rekayasa teknologi kami berpusat pada penataan alur kerja rumah sakit, instalasi laboratorium klinik mandiri, dan kemudahan akses data bagi tenaga medis.'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {healthcareIndustries.map((ind) => (
                <div
                  key={ind.id}
                  className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-sky-500 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center mb-4 border border-sky-100">
                      {getIndustryIcon(ind.id)}
                    </div>
                    <h3 className="font-extrabold text-base text-slate-900 mb-2">{ind.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{ind.description}</p>

                    <div className="space-y-2 mb-4">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">
                        {isEn ? 'Key Requirements:' : 'Kebutuhan Kunci:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {ind.keyNeeds.map((need, idx) => (
                          <span key={idx} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                            {need}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-[10px] font-mono text-teal-700 font-bold block mb-1">
                      {isEn ? 'Tailored Solutions:' : 'Solusi yang Disesuaikan:'}
                    </span>
                    <p className="text-xs text-slate-700 font-medium">{ind.solutions.join(' • ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'supporting' && (
          <div className="space-y-8">
            <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-800 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-slate-600 shrink-0"></span>
              <span>
                {isEn
                  ? 'PT. Intech Multi Solusi also provides custom software engineering, system integration, and IT governance across non-healthcare industries.'
                  : 'PT. Intech Multi Solusi juga menyediakan keahlian custom software development, integrasi sistem data, dan tata kelola IT untuk berbagai sektor non-healthcare.'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {supportingIndustries.map((ind) => (
                <div
                  key={ind.id}
                  className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-slate-800 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center mb-4 border border-slate-200">
                      {getIndustryIcon(ind.id)}
                    </div>
                    <h3 className="font-extrabold text-base text-slate-900 mb-2">{ind.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{ind.description}</p>

                    <div className="space-y-2 mb-4">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">
                        {isEn ? 'Digital Priority:' : 'Fokus Kebutuhan Digital:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {ind.keyNeeds.map((need, idx) => (
                          <span key={idx} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                            {need}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-[10px] font-mono text-sky-700 font-bold block mb-1">
                      {isEn ? 'Solution Scope:' : 'Cakupan Solusi:'}
                    </span>
                    <p className="text-xs text-slate-700 font-medium">{ind.solutions.join(' • ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 text-center">
          <button
            onClick={onNavigateContact}
            className="px-6 py-3.5 bg-slate-900 hover:bg-sky-600 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2 shadow-sm"
          >
            <span>
              {isEn ? 'Discuss Your Industry Requirements' : 'Diskusikan Kebutuhan Industri Anda'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
