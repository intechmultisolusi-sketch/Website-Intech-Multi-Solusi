import React, { useState } from 'react';
import { X, SlidersHorizontal, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface RequirementEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyToConsultation: (summary: {
    facilityType: string;
    modules: string[];
    scale: string;
    recommendedScope: string;
  }) => void;
}

export const RequirementEstimatorModal: React.FC<RequirementEstimatorModalProps> = ({
  isOpen,
  onClose,
  onApplyToConsultation,
}) => {
  const { isEn } = useLanguage();
  const [facilityType, setFacilityType] = useState('RS Tipe B (200–400 TT)');
  const [scale, setScale] = useState('Menengah (50 - 150 Bed / 50 - 200 Sampel/Hari)');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Hospital Information System (HIS) — MedikaHIS',
    'Laboratory Information System — MedikaLAB',
  ]);

  if (!isOpen) return null;

  const facilityTypes = isEn
    ? [
        { value: 'RS Tipe A (250–400+ TT)', label: 'Type A Hospital (250–400+ Beds)' },
        { value: 'RS Tipe B (200–400 TT)', label: 'Type B Hospital (200–400 Beds)' },
        { value: 'RS Tipe C (100–200 TT)', label: 'Type C Hospital (100–200 Beds)' },
        { value: 'RS Tipe D / D Pratama (10–100 TT)', label: 'Type D / D Pratama Hospital (10–100 Beds)' },
        { value: 'Laboratorium Klinik / Diagnostik Mandiri', label: 'Clinical / Diagnostic Laboratory' },
        { value: 'Klinik / Puskesmas / Multi-Cabang', label: 'Clinic / Puskesmas / Healthcare Group' },
      ]
    : [
        { value: 'RS Tipe A (250–400+ TT)', label: 'RS Tipe A (250–400+ TT)' },
        { value: 'RS Tipe B (200–400 TT)', label: 'RS Tipe B (200–400 TT)' },
        { value: 'RS Tipe C (100–200 TT)', label: 'RS Tipe C (100–200 TT)' },
        { value: 'RS Tipe D / D Pratama (10–100 TT)', label: 'RS Tipe D / D Pratama (10–100 TT)' },
        { value: 'Laboratorium Klinik / Diagnostik Mandiri', label: 'Laboratorium Klinik / Diagnostik Mandiri' },
        { value: 'Klinik / Puskesmas / Multi-Cabang', label: 'Klinik / Puskesmas / Healthcare Group' },
      ];

  const moduleOptions = [
    { id: 'his', name: 'Hospital Information System (HIS) — MedikaHIS' },
    { id: 'lis', name: 'Laboratory Information System — MedikaLAB' },
    { id: 'enviro', name: 'Modul Kimia Lingkungan — MedikaEnviro' },
    { id: 'interfacing', name: 'Analyzer / Medical Device Integration' },
    { id: 'emr', name: 'Electronic Medical Record (EMR/EHR)' },
    { id: 'ris-pacs', name: 'Radiology Information System (RIS & PACS)' },
    { id: 'bridging', name: 'BPJS / SATUSEHAT Interoperability Bridging' },
    { id: 'analytics', name: 'Healthcare Dashboard & TAT Analytics' },
    { id: 'infrastructure', name: 'IT Infrastructure' },
  ];

  const toggleModule = (name: string) => {
    setSelectedModules((prev) =>
      prev.includes(name) ? prev.filter((m) => m !== name) : [...prev, name]
    );
  };

  const handleApply = () => {
    const recommendedScope = isEn
      ? `Facility Requirement Estimate:\n• Facility Type: ${facilityType}\n• Operational Scale: ${scale}\n• Selected Modules (${selectedModules.length}): ${selectedModules.join(', ')}`
      : `Perencanaan Kebutuhan Faskes:\n• Jenis Fasilitas: ${facilityType}\n• Skala Operasional: ${scale}\n• Modul yang Dibutuhkan (${selectedModules.length}): ${selectedModules.join(', ')}`;
    onApplyToConsultation({
      facilityType,
      modules: selectedModules,
      scale,
      recommendedScope,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-100 pb-4 mb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-sky-50 text-sky-700 font-mono text-[10px] font-bold uppercase">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{isEn ? 'Facility System Estimator' : 'Simulasi Kebutuhan Faskes'}</span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              {isEn
                ? 'System & Module Needs Planner'
                : 'Perencanaan Kebutuhan Sistem & Modul'}
            </h2>
            <p className="text-xs text-slate-500">
              {isEn
                ? 'Select your facility profile to map the right MedikaHIS, MedikaLAB, MedikaEnviro, and integration modules.'
                : 'Pilih karakteristik fasilitas kesehatan Anda untuk memetakan ruang lingkup MedikaHIS, MedikaLAB, MedikaEnviro, dan integrasi yang tepat.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6 text-xs">
          <div>
            <label className="block font-bold text-slate-800 mb-2">
              {isEn ? '1. Healthcare Facility Type' : '1. Jenis Fasilitas Kesehatan'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {facilityTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFacilityType(type.value)}
                  className={`p-3 rounded-xl border text-left font-medium transition-all ${
                    facilityType === type.value
                      ? 'bg-sky-50 border-sky-600 text-sky-900 font-bold shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-800 mb-2">
              {isEn ? '2. Daily Operational Scale' : '2. Estimasi Skala Operasional Harian'}
            </label>
            <select
              value={scale}
              onChange={(e) => setScale(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-500 font-medium text-slate-800 text-xs"
            >
              <option value="Kecil (< 50 Bed / < 50 Sampel Lab per Hari)">
                {isEn ? 'Small (< 50 Beds / < 50 Lab Samples/Day)' : 'Kecil (< 50 Bed / < 50 Sampel Lab per Hari)'}
              </option>
              <option value="Menengah (50 - 150 Bed / 50 - 200 Sampel/Hari)">
                {isEn ? 'Medium (50–150 Beds / 50–200 Samples/Day)' : 'Menengah (50 - 150 Bed / 50 - 200 Sampel/Hari)'}
              </option>
              <option value="Besar (150 - 400 Bed / 200 - 600 Sampel/Hari)">
                {isEn ? 'Large (150–400 Beds / 200–600 Samples/Day)' : 'Besar (150 - 400 Bed / 200 - 600 Sampel/Hari)'}
              </option>
              <option value="Enterprise (> 400 Bed / High-Throughput Diagnostik)">
                {isEn ? 'Enterprise (> 400 Beds / High-Throughput)' : 'Enterprise (> 400 Bed / High-Throughput Diagnostik)'}
              </option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-800 mb-2">
              {isEn ? '3. Required Modules & Integrations' : '3. Modul & Integrasi yang Dibutuhkan'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {moduleOptions.map((mod) => {
                const isSelected = selectedModules.includes(mod.name);
                return (
                  <div
                    key={mod.id}
                    onClick={() => toggleModule(mod.name)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 ${
                      isSelected
                        ? 'bg-teal-50 border-teal-500 text-teal-950 font-bold shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border shrink-0 ${
                        isSelected ? 'bg-teal-600 border-teal-600 text-white' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span className="text-xs leading-tight">{mod.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 space-y-2 shadow-xs">
            <span className="text-[10px] font-mono text-teal-700 font-bold uppercase block">
              {isEn ? 'Recommended Blueprint Summary:' : 'Ringkasan Blueprint Rekomendasi:'}
            </span>
            <div className="text-slate-700 text-xs">
              {isEn ? (
                <>
                  For <b>{facilityType}</b> at <b>{scale}</b> scale, we recommend deploying{' '}
                  <b>{selectedModules.length} integrated modules</b> for seamless clinical, diagnostic, and administrative workflows.
                </>
              ) : (
                <>
                  Untuk <b>{facilityType}</b> dengan skala <b>{scale}</b>, sistem direkomendasikan mengadopsi{' '}
                  <b>{selectedModules.length} modul terintegrasi</b> guna menjamin kesinambungan alur kerja pra-analitik, transmisi data, dan pencatatan rekam medis.
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[11px] text-slate-500">
            {isEn
              ? 'Your estimate will prefill the consultation form.'
              : 'Hasil simulasi akan otomatis diisi ke formulir konsultasi.'}
          </span>
          <button
            onClick={handleApply}
            className="w-full sm:w-auto px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>{isEn ? 'Apply & Request Consultation' : 'Terapkan & Ajukan Konsultasi'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
