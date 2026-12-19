import React from 'react';
import { Building2, FlaskConical, Leaf, ArrowRight } from 'lucide-react';
import { getCompanyInfo, INTECH_LOGO } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: (solution?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenConsultation }) => {
  const { language, isEn } = useLanguage();
  const companyInfo = getCompanyInfo(language);

  return (
    <footer className="bg-slate-50 text-slate-600 text-xs border-t border-slate-200">
      <div className="border-b border-slate-200 bg-gradient-to-r from-sky-50 via-white to-teal-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {isEn
                ? 'Ready to Transform Your Hospital & Laboratory Workflow?'
                : 'Siap Mentransformasi Alur Kerja Rumah Sakit & Laboratorium Anda?'}
            </h3>
            <p className="text-xs text-slate-600 max-w-2xl">
              {isEn
                ? 'Discuss MedikaHIS SIMRS, MedikaLAB LIS, MedikaEnviro, or medical device integration with PT. Intech Multi Solusi consultants.'
                : 'Diskusikan implementasi SIMRS MedikaHIS, LIS MedikaLAB, MedikaEnviro, atau integrasi perangkat medis bersama tim konsultan teknologi PT. Intech Multi Solusi.'}
            </p>
          </div>
          <button
            onClick={() => onOpenConsultation()}
            className="px-6 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md shadow-sky-600/20 shrink-0 flex items-center gap-2"
          >
            <span>{isEn ? 'Consult Your Needs' : 'Konsultasikan Kebutuhan Anda'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <div onClick={() => onNavigate('home')} className="inline-block cursor-pointer select-none group">
              <img
                src={INTECH_LOGO}
                alt="PT. Intech Multi Solusi Logo"
                className="h-10 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              />
            </div>

            <p className="text-slate-600 leading-relaxed pr-6 text-xs">
              {isEn
                ? 'Trusted technology and digital transformation partner specializing in MedikaHIS Hospital Information Systems, MedikaLAB Laboratory Systems, diagnostic device integration, and enterprise software across Indonesia.'
                : 'Perusahaan teknologi dan transformasi digital terpercaya yang berfokus pada pengembangan sistem informasi rumah sakit MedikaHIS, sistem laboratorium MedikaLAB, integrasi perangkat medis diagnostik, dan software enterprise di Indonesia.'}
            </p>

            <blockquote className="text-[11px] text-slate-700 italic border-l-2 border-sky-600 pl-3 py-0.5 font-medium">
              “{companyInfo.brandStatement}”
            </blockquote>

            <div className="text-[10px] text-slate-500 pt-2 font-mono">
              Positioning: {companyInfo.positioning}
            </div>
          </div>

          <div className="space-y-3">
            <div className="font-extrabold text-slate-900 uppercase tracking-wider text-xs">
              Healthcare Systems
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('medikahis')}
                  className="text-sky-700 font-bold hover:text-sky-800 transition-colors text-left flex items-center gap-1.5"
                >
                  <Building2 className="w-3.5 h-3.5 text-sky-600" />
                  <span>MedikaHIS — SIMRS</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('medikalab')}
                  className="text-teal-700 font-bold hover:text-teal-800 transition-colors text-left flex items-center gap-1.5"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-teal-600" />
                  <span>MedikaLAB — LIS</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('medikaenviro')}
                  className="text-emerald-700 font-bold hover:text-emerald-800 transition-colors text-left flex items-center gap-1.5"
                >
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                  <span>MedikaEnviro — {isEn ? 'Env. Chem' : 'Kimia Lingk.'}</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('healthcare')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  Radiology Information System (RIS)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('healthcare')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  Electronic Medical Record (EMR/EHR)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('integration')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  PACS Integration & DICOM
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('integration')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  Analyzer & Device Interfacing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('healthcare')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  Healthcare Interoperability
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-extrabold text-slate-900 uppercase tracking-wider text-xs">
              {isEn ? 'Technology & Services' : 'Teknologi & Layanan'}
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('custom-software')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  Custom Software Development
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('integration')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  System Integration & Bridging
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('it-solutions')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  IT Infrastructure & Security
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('it-solutions')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  Digital Transformation Consulting
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('industries')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  Industries We Serve
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  {isEn ? 'About Company' : 'Tentang Perusahaan'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('insights')} className="hover:text-sky-600 transition-colors text-left text-slate-600">
                  {isEn ? 'Insights & Articles' : 'Insights & Wawasan Teknis'}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-extrabold text-slate-900 uppercase tracking-wider text-xs">
              {isEn ? 'Official Contact' : 'Kontak Resmi Perusahaan'}
            </div>
            <address className="not-italic space-y-3 text-xs text-slate-600">
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px] font-bold block uppercase">
                  {isEn ? 'Office:' : 'Kantor:'}
                </span>
                <p className="leading-relaxed text-slate-800">{companyInfo.address}</p>
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px] font-bold block uppercase">
                  {isEn ? 'Official Email:' : 'Email Resmi:'}
                </span>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-sky-700 hover:text-sky-800 font-medium hover:underline block"
                >
                  {companyInfo.email}
                </a>
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px] font-bold block uppercase">
                  Hotline / WhatsApp:
                </span>
                <a
                  href={`https://wa.me/${companyInfo.phoneRaw}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-700 hover:text-emerald-800 font-bold hover:underline block"
                >
                  {companyInfo.phone}
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} PT. Intech Multi Solusi.{' '}
            {isEn ? 'All rights reserved.' : 'Seluruh hak cipta dilindungi undang-undang.'}
          </div>
          <div className="flex flex-wrap gap-4 text-slate-500 font-mono text-[10px]">
            <span>MedikaHIS</span>
            <span>•</span>
            <span>MedikaLAB LIS</span>
            <span>•</span>
            <span>MedikaEnviro</span>
            <span>•</span>
            <span>Analyzer Interfacing</span>
            <span>•</span>
            <span>EMR</span>
            <span>•</span>
            <span>Enterprise Integration</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
