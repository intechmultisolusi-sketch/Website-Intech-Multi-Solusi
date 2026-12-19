/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HealthcareSolutionsSection } from './components/HealthcareSolutionsSection';
import { MedikaHisSection } from './components/MedikaHisSection';
import { MedikaLabSection } from './components/MedikaLabSection';
import { MedikaEnviroSection } from './components/MedikaEnviroSection';
import { SystemIntegrationSection } from './components/SystemIntegrationSection';
import { CustomSoftwareSection } from './components/CustomSoftwareSection';
import { ITSolutionsSection } from './components/ITSolutionsSection';
import { IndustriesSection } from './components/IndustriesSection';
import { AboutUsSection } from './components/AboutUsSection';
import { InsightsSection } from './components/InsightsSection';
import { ConsultationForm } from './components/ConsultationForm';
import { Footer } from './components/Footer';
import { SolutionModal } from './components/SolutionModal';
import { RequirementEstimatorModal } from './components/RequirementEstimatorModal';
import { HealthcareSolution } from './data/companyData';

function AppContent() {
  const { isEn } = useLanguage();
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedSolution, setSelectedSolution] = useState<HealthcareSolution | null>(null);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState<boolean>(false);
  const [prefilledSolution, setPrefilledSolution] = useState<string>(
    'Hospital Information System (HIS) — MedikaHIS'
  );

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConsultation = (solutionName?: string) => {
    if (solutionName) {
      setPrefilledSolution(solutionName);
    }
    if (currentPage === 'home') {
      const contactEl = document.getElementById('contact-section');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        handleNavigate('contact');
      }
    } else {
      handleNavigate('contact');
    }
  };

  const handleOpenMedikaHisDemo = () => {
    setPrefilledSolution('Hospital Information System (HIS) — MedikaHIS');
    handleOpenConsultation('Hospital Information System (HIS) — MedikaHIS');
  };

  const handleOpenMedikaLabDemo = () => {
    setPrefilledSolution('Laboratory Information System — MedikaLAB');
    handleOpenConsultation('Laboratory Information System — MedikaLAB');
  };

  const handleOpenMedikaEnviroDemo = () => {
    setPrefilledSolution('Modul Kimia Lingkungan — MedikaEnviro');
    handleOpenConsultation('Modul Kimia Lingkungan — MedikaEnviro');
  };

  const handleApplyEstimator = (summary: {
    facilityType: string;
    modules: string[];
    scale: string;
    recommendedScope: string;
  }) => {
    setPrefilledSolution(summary.modules[0] || 'Hospital Information System (HIS) — MedikaHIS');
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans antialiased selection:bg-sky-600 selection:text-white">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenEstimator={() => setIsEstimatorOpen(true)}
      />

      <main className="flex-1 bg-white">
        {/* VIEW 1: HOME */}
        {currentPage === 'home' && (
          <div>
            <HeroSection
              onNavigate={handleNavigate}
              onOpenConsultation={handleOpenConsultation}
              onOpenEstimator={() => setIsEstimatorOpen(true)}
            />

            <HealthcareSolutionsSection
              onSelectSolution={(sol) => setSelectedSolution(sol)}
              onNavigate={handleNavigate}
            />

            <MedikaHisSection
              onOpenDemoRequest={handleOpenMedikaHisDemo}
              onNavigateContact={() =>
                handleOpenConsultation('Hospital Information System (HIS) — MedikaHIS')
              }
            />

            <MedikaLabSection
              onOpenDemoRequest={handleOpenMedikaLabDemo}
              onNavigateContact={() =>
                handleOpenConsultation('Laboratory Information System — MedikaLAB')
              }
            />

            <MedikaEnviroSection
              onOpenDemoRequest={handleOpenMedikaEnviroDemo}
              onNavigateContact={() =>
                handleOpenConsultation('Modul Kimia Lingkungan — MedikaEnviro')
              }
            />

            <SystemIntegrationSection
              onNavigateContact={() => handleOpenConsultation('Healthcare System Integration')}
            />

            <CustomSoftwareSection
              onNavigateContact={() => handleOpenConsultation('Custom Software Development')}
            />

            <ITSolutionsSection
              onNavigateContact={() => handleOpenConsultation('IT Infrastructure')}
            />

            <IndustriesSection
              onNavigateContact={() =>
                handleOpenConsultation('Hospital Information System (HIS) — MedikaHIS')
              }
            />

            <AboutUsSection onNavigateContact={() => handleOpenConsultation()} />

            <InsightsSection onNavigateContact={() => handleOpenConsultation()} />

            <ConsultationForm prefilledSolution={prefilledSolution} />
          </div>
        )}

        {/* VIEW 2: ABOUT */}
        {currentPage === 'about' && (
          <div>
            <AboutUsSection
              onNavigateContact={() => handleOpenConsultation()}
              isStandalonePage={true}
            />
            <ConsultationForm prefilledSolution={prefilledSolution} />
          </div>
        )}

        {/* VIEW 3: HEALTHCARE SOLUTIONS */}
        {currentPage === 'healthcare' && (
          <div>
            <div className="bg-gradient-to-b from-sky-50/60 via-white to-white text-slate-800 py-16 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-lg uppercase tracking-wider inline-block mb-3 shadow-xs">
                  {isEn ? 'Healthcare Solutions Ecosystem' : 'Ekosistem Solusi Kesehatan'}
                </span>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
                  Healthcare Information Systems & Interoperability
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                  {isEn
                    ? 'Complete portfolio of hospital technology (MedikaHIS), laboratory systems (MedikaLAB), radiology integration, and EMR crafted modularly for your workflows.'
                    : 'Portofolio lengkap teknologi rumah sakit (MedikaHIS), sistem laboratorium (MedikaLAB), integrasi modalitas radiologi, dan rekam medis elektronik yang dibangun secara modular dan dapat disesuaikan dengan alur faskes Anda.'}
                </p>
              </div>
            </div>

            <HealthcareSolutionsSection
              onSelectSolution={(sol) => setSelectedSolution(sol)}
              onNavigate={handleNavigate}
            />

            <SystemIntegrationSection
              onNavigateContact={() => handleOpenConsultation('Healthcare System Integration')}
            />

            <ConsultationForm prefilledSolution={prefilledSolution} />
          </div>
        )}

        {/* VIEW 4: MEDIKAHIS STANDALONE */}
        {currentPage === 'medikahis' && (
          <div>
            <MedikaHisSection
              onOpenDemoRequest={handleOpenMedikaHisDemo}
              onNavigateContact={() =>
                handleOpenConsultation('Hospital Information System (HIS) — MedikaHIS')
              }
            />
            <ConsultationForm prefilledSolution="Hospital Information System (HIS) — MedikaHIS" />
          </div>
        )}

        {/* VIEW 5: MEDIKALAB STANDALONE */}
        {currentPage === 'medikalab' && (
          <div>
            <MedikaLabSection
              onOpenDemoRequest={handleOpenMedikaLabDemo}
              onNavigateContact={() =>
                handleOpenConsultation('Laboratory Information System — MedikaLAB')
              }
            />
            <ConsultationForm prefilledSolution="Laboratory Information System — MedikaLAB" />
          </div>
        )}

        {/* VIEW 5B: MEDIKAENVIRO STANDALONE */}
        {currentPage === 'medikaenviro' && (
          <div>
            <MedikaEnviroSection
              onOpenDemoRequest={handleOpenMedikaEnviroDemo}
              onNavigateContact={() =>
                handleOpenConsultation('Modul Kimia Lingkungan — MedikaEnviro')
              }
            />
            <ConsultationForm prefilledSolution="Modul Kimia Lingkungan — MedikaEnviro" />
          </div>
        )}

        {/* VIEW 6: CUSTOM SOFTWARE */}
        {currentPage === 'custom-software' && (
          <div>
            <div className="bg-gradient-to-b from-sky-50/60 via-white to-white text-slate-800 py-16 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-lg uppercase tracking-wider inline-block mb-3 shadow-xs">
                  {isEn ? 'Software Engineering Services' : 'Layanan Rekayasa Perangkat Lunak'}
                </span>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
                  Software Solutions Designed for Your Business
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                  {isEn
                    ? 'Custom software development tailored for hospitals, laboratories, clinics, government agencies, and modern enterprises.'
                    : 'Pengembangan software berbasis kebutuhan spesifik (custom development) untuk rumah sakit, laboratorium, klinik rujukan, instansi pemerintah, dan enterprise modern.'}
                </p>
              </div>
            </div>

            <CustomSoftwareSection
              onNavigateContact={() => handleOpenConsultation('Custom Software Development')}
            />
            <ConsultationForm prefilledSolution="Custom Software Development" />
          </div>
        )}

        {/* VIEW 7: SYSTEM INTEGRATION */}
        {currentPage === 'integration' && (
          <div>
            <div className="bg-gradient-to-b from-sky-50/60 via-white to-white text-slate-800 py-16 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-lg uppercase tracking-wider inline-block mb-3 shadow-xs">
                  {isEn ? 'Medical Device & Data Connectivity' : 'Konektivitas Perangkat Medis & Data'}
                </span>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
                  Connecting Systems, Devices, and Data
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                  {isEn
                    ? 'Laboratory instrument interfacing, bedside device integration, BPJS bridging, and HL7 / FHIR R4 data standardization.'
                    : 'Interfacing instrumen laboratorium, integrasi perangkat bedside, bridging sistem BPJS, serta standarisasi format data HL7 dan FHIR.'}
                </p>
              </div>
            </div>

            <SystemIntegrationSection
              onNavigateContact={() =>
                handleOpenConsultation('Analyzer / Medical Device Integration')
              }
            />
            <ConsultationForm prefilledSolution="Analyzer / Medical Device Integration" />
          </div>
        )}

        {/* VIEW 8: IT SOLUTIONS */}
        {currentPage === 'it-solutions' && (
          <div>
            <div className="bg-gradient-to-b from-sky-50/60 via-white to-white text-slate-800 py-16 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-lg uppercase tracking-wider inline-block mb-3 shadow-xs">
                  {isEn ? 'Infrastructure & Governance' : 'Infrastruktur & Tata Kelola'}
                </span>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
                  IT Solutions & Digital Transformation
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                  {isEn
                    ? 'Server infrastructure, secure medical VLAN networking, virtualization, cybersecurity protection, and digital transformation consulting.'
                    : 'Penyediaan infrastruktur server, jaringan VLAN medis yang aman, virtualisasi, perlindungan keamanan siber, dan konsultasi transformasi digital.'}
                </p>
              </div>
            </div>

            <ITSolutionsSection
              onNavigateContact={() => handleOpenConsultation('IT Infrastructure')}
            />
            <ConsultationForm prefilledSolution="IT Infrastructure" />
          </div>
        )}

        {/* VIEW 9: INDUSTRIES */}
        {currentPage === 'industries' && (
          <div>
            <div className="bg-gradient-to-b from-sky-50/60 via-white to-white text-slate-800 py-16 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-lg uppercase tracking-wider inline-block mb-3 shadow-xs">
                  {isEn ? 'Industry Ecosystem' : 'Ekosistem Industri'}
                </span>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
                  Industries We Serve
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                  {isEn
                    ? 'Strategic technology partner for general & specialty hospitals, clinical labs, MCU centers, energy, mining, and corporations.'
                    : 'Mitra strategis untuk rumah sakit umum & khusus, laboratorium klinik mandiri, sentra MCU, serta sektor industri energi, pertambangan, dan korporasi.'}
                </p>
              </div>
            </div>

            <IndustriesSection
              onNavigateContact={() =>
                handleOpenConsultation('Hospital Information System (HIS) — MedikaHIS')
              }
            />
            <ConsultationForm prefilledSolution={prefilledSolution} />
          </div>
        )}

        {/* VIEW 10: INSIGHTS */}
        {currentPage === 'insights' && (
          <div>
            <div className="bg-gradient-to-b from-sky-50/60 via-white to-white text-slate-800 py-16 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-lg uppercase tracking-wider inline-block mb-3 shadow-xs">
                  Knowledge Hub
                </span>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
                  Healthcare Insights & Perspectives
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                  {isEn
                    ? 'Latest insights on laboratory TAT optimization, EMR adoption strategies, and diagnostic instrument integration.'
                    : 'Wawasan terkini seputar optimalisasi Turnaround Time (TAT) laboratorium, strategi adopsi rekam medis elektronik, dan integrasi instrumen diagnostik.'}
                </p>
              </div>
            </div>

            <InsightsSection onNavigateContact={() => handleOpenConsultation()} />
            <ConsultationForm prefilledSolution={prefilledSolution} />
          </div>
        )}

        {/* VIEW 11: CONTACT */}
        {currentPage === 'contact' && (
          <div>
            <ConsultationForm prefilledSolution={prefilledSolution} />
          </div>
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenConsultation={handleOpenConsultation} />

      <SolutionModal
        solution={selectedSolution}
        onClose={() => setSelectedSolution(null)}
        onConsult={(solName) => {
          setSelectedSolution(null);
          handleOpenConsultation(solName);
        }}
      />

      <RequirementEstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onApplyToConsultation={handleApplyEstimator}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
