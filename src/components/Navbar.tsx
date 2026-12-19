import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Cpu,
  FileText,
  SlidersHorizontal,
  Globe,
} from 'lucide-react';
import {
  getCompanyInfo,
  INTECH_LOGO,
  MEDIKAHIS_LOGO,
  MEDIKALAB_LOGO,
  MEDIKAENVIRO_LOGO,
} from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenEstimator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenEstimator }) => {
  const { language, setLanguage, isEn } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [healthcareDropdown, setHealthcareDropdown] = useState(false);
  const companyInfo = getCompanyInfo(language);

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setHealthcareDropdown(false);
  };

  const whatsappText = isEn
    ? 'Hello%20PT.%20Intech%20Multi%20Solusi,%20I%20would%20like%20to%20consult%20about%20hospital/laboratory%20system%20solutions.'
    : 'Halo%20PT.%20Intech%20Multi%20Solusi,%20saya%20ingin%20berkonsultasi%20mengenai%20kebutuhan%20sistem%20faskes/laboratorium.';

  return (
    <>
      {/* TOPBAR INFORMASI RESMI */}
      <div className="bg-slate-50 text-slate-600 text-xs py-2 px-4 border-b border-slate-200 tracking-tight">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5 text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>Kebayoran Lama, Jakarta Selatan 12240</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-slate-600">
              <Mail className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <a href={`mailto:${companyInfo.email}`} className="hover:text-slate-900 transition-colors">
                {companyInfo.email}
              </a>
            </span>
            <span className="hidden lg:inline-block text-[11px] text-teal-800 font-medium bg-teal-50 px-2 py-0.5 rounded border border-teal-200/80">
              {isEn ? 'Hospital & Laboratory System Consulting' : 'Konsultasi Sistem Rumah Sakit & Laboratorium'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${companyInfo.phoneRaw}?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>{companyInfo.phone} (Hotline / WhatsApp)</span>
            </a>
          </div>
        </div>
      </div>

      {/* HEADER UTAMA */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2">
          {/* Logo Brand PT. Intech Multi Solusi Resmi */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center cursor-pointer select-none py-1 group shrink-0"
          >
            <img
              src={INTECH_LOGO}
              alt="PT. Intech Multi Solusi Logo"
              className="h-9 sm:h-11 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </div>

          {/* Navigasi Desktop */}
          <nav className="hidden xl:flex items-center gap-0.5">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-2.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                currentPage === 'home' ? 'text-sky-600 bg-sky-50' : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              {isEn ? 'Home' : 'Beranda'}
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`px-2 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                currentPage === 'about' ? 'text-sky-600 bg-sky-50' : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              {isEn ? 'About' : 'Tentang'}
            </button>

            {/* Dropdown Healthcare Solutions */}
            <div
              className="relative"
              onMouseEnter={() => setHealthcareDropdown(true)}
              onMouseLeave={() => setHealthcareDropdown(false)}
            >
              <button
                onClick={() => handleNavClick('healthcare')}
                className={`px-2 py-2 text-xs font-bold rounded-lg flex items-center gap-1 transition-colors whitespace-nowrap ${
                  ['healthcare', 'medikahis', 'medikalab', 'medikaenviro'].includes(currentPage)
                    ? 'text-sky-600 bg-sky-50'
                    : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
                }`}
              >
                <span>{isEn ? 'Solutions' : 'Solusi'}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {healthcareDropdown && (
                <div className="absolute left-0 mt-1 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-2.5 z-50">
                  <div className="p-2 border-b border-slate-100 mb-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      {isEn ? 'Healthcare Ecosystem' : 'Ekosistem Healthcare'}
                    </span>
                    <span className="text-xs text-slate-600">
                      {isEn ? 'Integrated hospital & diagnostic products' : 'Produk terintegrasi faskes & diagnostik'}
                    </span>
                  </div>

                  {/* MedikaHIS */}
                  <button
                    onClick={() => handleNavClick('medikahis')}
                    className="w-full text-left p-2.5 rounded-xl bg-sky-50/70 hover:bg-sky-100/70 border border-sky-200/80 transition-colors flex items-start gap-2.5 mb-1.5 group"
                  >
                    <img
                      src={MEDIKAHIS_LOGO}
                      alt="MedikaHIS"
                      className="h-7 w-16 object-contain bg-white rounded-lg p-1 border border-sky-200 shrink-0 mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-xs text-sky-900 flex items-center justify-between gap-1">
                        <span>MedikaHIS — SIMRS</span>
                        <span className="text-[9px] bg-sky-600 text-white px-1.5 py-0.5 rounded font-mono shrink-0">
                          {isEn ? 'NEW' : 'BARU'}
                        </span>
                      </div>
                      <div className="text-[11px] text-sky-800">
                        {isEn ? 'Hospital system for Type A–D Pratama' : 'SIMRS RS Tipe A, B, C, D & D Pratama'}
                      </div>
                    </div>
                  </button>

                  {/* MedikaLAB */}
                  <button
                    onClick={() => handleNavClick('medikalab')}
                    className="w-full text-left p-2.5 rounded-xl bg-teal-50/60 hover:bg-teal-100/60 border border-teal-200/80 transition-colors flex items-start gap-2.5 mb-1.5 group"
                  >
                    <img
                      src={MEDIKALAB_LOGO}
                      alt="MedikaLAB"
                      className="h-7 w-16 object-contain bg-white rounded-lg p-1 border border-teal-200 shrink-0 mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-xs text-teal-900 flex items-center justify-between gap-1">
                        <span>MedikaLAB — LIS</span>
                        <span className="text-[9px] bg-teal-600 text-white px-1.5 py-0.5 rounded font-mono shrink-0">
                          {isEn ? 'FOCUS' : 'FOKUS'}
                        </span>
                      </div>
                      <div className="text-[11px] text-teal-800">
                        {isEn ? 'Laboratory system & analyzer bridging' : 'Sistem informasi laboratorium & analyzer'}
                      </div>
                    </div>
                  </button>

                  {/* MedikaEnviro */}
                  <button
                    onClick={() => handleNavClick('medikaenviro')}
                    className="w-full text-left p-2.5 rounded-xl bg-emerald-50/60 hover:bg-emerald-100/60 border border-emerald-200/80 transition-colors flex items-start gap-2.5 mb-1.5 group"
                  >
                    <img
                      src={MEDIKAENVIRO_LOGO}
                      alt="MedikaEnviro"
                      className="h-7 w-16 object-contain bg-white rounded-lg p-1 border border-emerald-200 shrink-0 mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-xs text-emerald-900 flex items-center justify-between gap-1">
                        <span>MedikaEnviro</span>
                        <span className="text-[9px] bg-emerald-600 text-white px-1.5 py-0.5 rounded font-mono shrink-0">
                          {isEn ? 'NEW' : 'BARU'}
                        </span>
                      </div>
                      <div className="text-[11px] text-emerald-800">
                        {isEn ? 'Environmental chemistry & SNI lab module' : 'Modul kimia lingkungan & uji air SNI'}
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNavClick('integration')}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 transition-colors flex items-start gap-2.5 group"
                  >
                    <Cpu className="w-4 h-4 text-sky-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-xs text-slate-900 group-hover:text-sky-600">
                        {isEn ? 'Device & Analyzer Interfacing' : 'Device & Analyzer Interfacing'}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {isEn ? 'ASTM/HL7/Serial lab instrument bridging' : 'Integrasi ASTM/HL7/Serial alat laboratorium'}
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNavClick('healthcare')}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 transition-colors flex items-start gap-2.5 group"
                  >
                    <FileText className="w-4 h-4 text-sky-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-xs text-slate-900 group-hover:text-sky-600">
                        EMR / EHR, RIS & PACS
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {isEn ? 'Digital medical records & imaging' : 'Rekam medis digital & radiologi terpadu'}
                      </div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('medikahis')}
              className={`px-2 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                currentPage === 'medikahis'
                  ? 'text-sky-700 bg-sky-50'
                  : 'text-sky-700 hover:text-sky-800 hover:bg-sky-50/60'
              }`}
            >
              MedikaHIS
            </button>

            <button
              onClick={() => handleNavClick('medikalab')}
              className={`px-2 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                currentPage === 'medikalab'
                  ? 'text-teal-700 bg-teal-50'
                  : 'text-teal-700 hover:text-teal-800 hover:bg-teal-50/60'
              }`}
            >
              MedikaLAB
            </button>

            <button
              onClick={() => handleNavClick('medikaenviro')}
              className={`px-2 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                currentPage === 'medikaenviro'
                  ? 'text-emerald-700 bg-emerald-50'
                  : 'text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50/60'
              }`}
            >
              MedikaEnviro
            </button>

            <button
              onClick={() => handleNavClick('custom-software')}
              className={`px-2 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                currentPage === 'custom-software' ? 'text-sky-600 bg-sky-50' : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              Software
            </button>

            <button
              onClick={() => handleNavClick('integration')}
              className={`px-2 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                currentPage === 'integration' ? 'text-sky-600 bg-sky-50' : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              {isEn ? 'Integration' : 'Integrasi'}
            </button>

            <button
              onClick={() => handleNavClick('it-solutions')}
              className={`px-2 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                currentPage === 'it-solutions' ? 'text-sky-600 bg-sky-50' : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              IT
            </button>

            <button
              onClick={() => handleNavClick('industries')}
              className={`px-2 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                currentPage === 'industries' ? 'text-sky-600 bg-sky-50' : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              {isEn ? 'Industries' : 'Industri'}
            </button>

            <button
              onClick={() => handleNavClick('insights')}
              className={`px-2 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                currentPage === 'insights' ? 'text-sky-600 bg-sky-50' : 'text-slate-700 hover:text-sky-600 hover:bg-slate-50'
              }`}
            >
              {isEn ? 'Insights' : 'Wawasan'}
            </button>
          </nav>

          {/* Language Switcher + Action CTAs (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Bilingual Toggle ID / EN */}
            <div
              className="inline-flex items-center p-1 rounded-lg bg-slate-100 border border-slate-200"
              role="group"
              aria-label={isEn ? 'Switch language' : 'Pilih bahasa'}
            >
              <Globe className="w-3.5 h-3.5 text-slate-500 ml-1.5 mr-1 shrink-0" />
              <button
                type="button"
                onClick={() => setLanguage('id')}
                className={`px-2 py-1 text-[11px] font-extrabold rounded-md transition-all ${
                  language === 'id'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Bahasa Indonesia"
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 text-[11px] font-extrabold rounded-md transition-all ${
                  language === 'en'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            <button
              onClick={onOpenEstimator}
              className="px-3 py-2 text-xs font-bold text-slate-700 hover:text-sky-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap"
              title={isEn ? 'Estimate your facility system needs' : 'Hitung kebutuhan sistem faskes Anda'}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-sky-600" />
              <span className="hidden 2xl:inline">{isEn ? 'Estimator' : 'Simulasi'}</span>
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className="px-3.5 py-2.5 text-xs font-extrabold text-white bg-sky-600 hover:bg-sky-500 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 group whitespace-nowrap"
            >
              <span>{isEn ? 'Consult Us' : 'Konsultasi'}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 xl:hidden">
            {/* Compact Mobile Language Toggle */}
            <div className="lg:hidden inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setLanguage('id')}
                className={`px-2 py-1 text-[10px] font-extrabold rounded-md transition-all ${
                  language === 'id' ? 'bg-sky-600 text-white' : 'text-slate-600'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 text-[10px] font-extrabold rounded-md transition-all ${
                  language === 'en' ? 'bg-sky-600 text-white' : 'text-slate-600'
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={onOpenEstimator}
              className="p-2 text-xs font-bold text-sky-600 bg-sky-50 rounded-lg sm:flex items-center gap-1 hidden lg:hidden"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{isEn ? 'Estimator' : 'Simulasi'}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 max-h-[85vh] overflow-y-auto shadow-xl">
            <button
              onClick={() => handleNavClick('home')}
              className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold ${
                currentPage === 'home' ? 'text-sky-600 bg-sky-50' : 'text-slate-700'
              }`}
            >
              {isEn ? 'Home' : 'Beranda'}
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold ${
                currentPage === 'about' ? 'text-sky-600 bg-sky-50' : 'text-slate-700'
              }`}
            >
              {isEn ? 'About Us' : 'Tentang Kami'}
            </button>

            {/* Mobile Healthcare Submenu */}
            <div className="py-2 px-3 bg-slate-50 rounded-xl space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-1">
                {isEn ? 'Healthcare Solutions' : 'Solusi Kesehatan'}
              </span>
              <button
                onClick={() => handleNavClick('medikahis')}
                className="w-full text-left py-2 px-2.5 bg-sky-100/70 text-sky-900 rounded-lg text-xs font-bold flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-2">
                  <img
                    src={MEDIKAHIS_LOGO}
                    alt="MedikaHIS"
                    className="h-5 w-12 object-contain bg-white rounded px-1"
                  />
                  <span>MedikaHIS — SIMRS</span>
                </span>
                <span className="text-[9px] bg-sky-600 text-white px-1.5 py-0.5 rounded font-mono">
                  {isEn ? 'NEW' : 'BARU'}
                </span>
              </button>
              <button
                onClick={() => handleNavClick('medikalab')}
                className="w-full text-left py-2 px-2.5 bg-teal-100/70 text-teal-900 rounded-lg text-xs font-bold flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-2">
                  <img
                    src={MEDIKALAB_LOGO}
                    alt="MedikaLAB"
                    className="h-5 w-12 object-contain bg-white rounded px-1"
                  />
                  <span>MedikaLAB — LIS</span>
                </span>
                <span className="text-[9px] bg-teal-700 text-white px-1.5 py-0.5 rounded font-mono">
                  {isEn ? 'FOCUS' : 'FOKUS'}
                </span>
              </button>
              <button
                onClick={() => handleNavClick('medikaenviro')}
                className="w-full text-left py-2 px-2.5 bg-emerald-100/70 text-emerald-900 rounded-lg text-xs font-bold flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-2">
                  <img
                    src={MEDIKAENVIRO_LOGO}
                    alt="MedikaEnviro"
                    className="h-5 w-12 object-contain bg-white rounded px-1"
                  />
                  <span>MedikaEnviro — {isEn ? 'Env. Chem' : 'Kimia Lingk.'}</span>
                </span>
                <span className="text-[9px] bg-emerald-700 text-white px-1.5 py-0.5 rounded font-mono">
                  {isEn ? 'NEW' : 'BARU'}
                </span>
              </button>
              <button
                onClick={() => handleNavClick('integration')}
                className="w-full text-left py-1.5 text-xs font-semibold text-slate-800 hover:text-sky-600 flex items-center justify-between"
              >
                <span>Medical Device & Analyzer Interfacing</span>
                <ChevronDown className="w-3 h-3 -rotate-90 opacity-60" />
              </button>
              <button
                onClick={() => handleNavClick('healthcare')}
                className="w-full text-left py-1.5 text-xs font-semibold text-slate-800 hover:text-sky-600 flex items-center justify-between"
              >
                <span>EMR/EHR, RIS & PACS Integration</span>
                <ChevronDown className="w-3 h-3 -rotate-90 opacity-60" />
              </button>
            </div>

            <button
              onClick={() => handleNavClick('custom-software')}
              className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold ${
                currentPage === 'custom-software' ? 'text-sky-600 bg-sky-50' : 'text-slate-700'
              }`}
            >
              {isEn ? 'Software Development' : 'Pengembangan Software'}
            </button>
            <button
              onClick={() => handleNavClick('integration')}
              className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold ${
                currentPage === 'integration' ? 'text-sky-600 bg-sky-50' : 'text-slate-700'
              }`}
            >
              {isEn ? 'System Integration' : 'Integrasi Sistem'}
            </button>
            <button
              onClick={() => handleNavClick('it-solutions')}
              className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold ${
                currentPage === 'it-solutions' ? 'text-sky-600 bg-sky-50' : 'text-slate-700'
              }`}
            >
              {isEn ? 'IT Solutions & Infrastructure' : 'Solusi & Infrastruktur IT'}
            </button>
            <button
              onClick={() => handleNavClick('industries')}
              className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold ${
                currentPage === 'industries' ? 'text-sky-600 bg-sky-50' : 'text-slate-700'
              }`}
            >
              {isEn ? 'Industries We Serve' : 'Industri yang Kami Layani'}
            </button>
            <button
              onClick={() => handleNavClick('insights')}
              className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold ${
                currentPage === 'insights' ? 'text-sky-600 bg-sky-50' : 'text-slate-700'
              }`}
            >
              {isEn ? 'Insights & Knowledge Hub' : 'Wawasan & Pusat Pengetahuan'}
            </button>

            <div className="pt-3 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEstimator();
                }}
                className="w-full py-2.5 text-center text-xs font-bold text-slate-700 bg-slate-100 rounded-lg flex items-center justify-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4 text-sky-600" />
                <span>{isEn ? 'Facility System Estimator' : 'Simulasi Kebutuhan Faskes'}</span>
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full py-3 text-center text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-lg shadow-sm flex items-center justify-center gap-2"
              >
                <span>{isEn ? 'Consult Your Needs' : 'Konsultasikan Kebutuhan Anda'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
