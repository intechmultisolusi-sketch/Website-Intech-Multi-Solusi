import React, { useState, useEffect } from 'react';
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { getCompanyInfo } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface ConsultationFormProps {
  prefilledSolution?: string;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  prefilledSolution,
}) => {
  const { language, isEn } = useLanguage();
  const companyInfo = getCompanyInfo(language);

  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    jobTitle: '',
    email: '',
    phone: '',
    orgType: 'Rumah Sakit Umum / Khusus',
    solution: prefilledSolution || 'Hospital Information System (HIS) — MedikaHIS',
    message: '',
  });

  useEffect(() => {
    if (prefilledSolution) {
      setFormData((prev) => ({ ...prev, solution: prefilledSolution }));
    }
  }, [prefilledSolution]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = isEn ? 'Full name is required.' : 'Nama lengkap wajib diisi.';
    }
    if (!formData.organization.trim()) {
      newErrors.organization = isEn ? 'Organization / hospital name is required.' : 'Nama faskes / instansi wajib diisi.';
    }
    if (!formData.email.trim()) {
      newErrors.email = isEn ? 'Business email is required.' : 'Email bisnis wajib diisi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = isEn ? 'Invalid email format.' : 'Format email tidak valid.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = isEn ? 'Phone / WhatsApp number is required.' : 'Nomor telepon / WhatsApp wajib diisi.';
    } else if (formData.phone.replace(/\D/g, '').length < 8) {
      newErrors.phone = isEn ? 'Phone number must be at least 8 digits.' : 'Nomor telepon minimal 8 digit.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = isEn
        ? 'Please describe your requirements (at least 10 characters).'
        : 'Mohon sampaikan deskripsi kebutuhan minimal 10 karakter.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmissionSuccess(true);
    }, 900);
  };

  const getWhatsAppMessage = () => {
    const text = isEn
      ? `Hello PT. Intech Multi Solusi Team,\n\nI would like to consult regarding technology solutions:\n• Name: ${formData.fullName}\n• Organization: ${formData.organization} (${formData.orgType})\n• Role: ${formData.jobTitle || '-'}\n• Email: ${formData.email}\n• Phone: ${formData.phone}\n• Solution: ${formData.solution}\n• Details: ${formData.message}\n\nPlease let me know your availability for a discussion. Thank you.`
      : `Halo Tim PT. Intech Multi Solusi,\n\nSaya ingin berkonsultasi mengenai kebutuhan solusi teknologi:\n• Nama: ${formData.fullName}\n• Faskes/Instansi: ${formData.organization} (${formData.orgType})\n• Jabatan: ${formData.jobTitle || '-'}\n• Email: ${formData.email}\n• No Telp: ${formData.phone}\n• Solusi: ${formData.solution}\n• Catatan Kebutuhan: ${formData.message}\n\nMohon informasi ketersediaan jadwal diskusi. Terima kasih.`;
    return encodeURIComponent(text);
  };

  const handleCopySummary = () => {
    const summary = `${isEn ? 'Consultation Request' : 'Permintaan Konsultasi'} PT. Intech Multi Solusi\n${
      isEn ? 'Name' : 'Nama'
    }: ${formData.fullName}\n${isEn ? 'Organization' : 'Instansi'}: ${formData.organization}\nEmail: ${
      formData.email
    }\n${isEn ? 'Phone' : 'No'}: ${formData.phone}\n${isEn ? 'Solution' : 'Solusi'}: ${formData.solution}\n${
      isEn ? 'Message' : 'Pesan'
    }: ${formData.message}`;
    navigator.clipboard.writeText(summary);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      organization: '',
      jobTitle: '',
      email: '',
      phone: '',
      orgType: 'Rumah Sakit Umum / Khusus',
      solution: 'Hospital Information System (HIS) — MedikaHIS',
      message: '',
    });
    setSubmissionSuccess(false);
    setErrors({});
  };

  return (
    <section
      className="py-24 bg-white text-slate-800 relative overflow-hidden border-b border-slate-200"
      id="contact-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Kolom Kiri */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider shadow-xs">
                <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
                <span>{isEn ? 'Official Consultation & Contact' : 'Konsultasi & Kontak Resmi'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Let's Build Your Healthcare Digital Ecosystem
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {isEn
                  ? 'Discuss MedikaHIS SIMRS, MedikaLAB LIS, MedikaEnviro, medical device integration, or custom software requirements with PT. Intech Multi Solusi.'
                  : 'Diskusikan kebutuhan SIMRS MedikaHIS, laboratorium MedikaLAB, MedikaEnviro, integrasi perangkat medis, atau pengembangan software khusus bersama tim PT. Intech Multi Solusi.'}
              </p>
            </div>

            <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-6 shadow-sm text-xs">
              <div className="font-extrabold text-slate-900 text-sm border-b border-slate-200 pb-3 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-sky-600" />
                <span>PT. Intech Multi Solusi</span>
              </div>

              <div className="space-y-1">
                <div className="font-bold text-slate-700 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>{isEn ? 'Official Office Address:' : 'Alamat Kantor Resmi:'}</span>
                </div>
                <p className="text-slate-600 pl-5 leading-relaxed">{companyInfo.address}</p>
              </div>

              <div className="space-y-1 pt-3 border-t border-slate-200">
                <div className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>{isEn ? 'Business Email:' : 'Email Korespondensi:'}</span>
                </div>
                <div className="pl-5">
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="text-sky-700 hover:text-sky-800 font-bold hover:underline text-xs"
                  >
                    {companyInfo.email}
                  </a>
                </div>
              </div>

              <div className="space-y-1 pt-3 border-t border-slate-200">
                <div className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{isEn ? 'Phone / WhatsApp Hotline:' : 'Telepon / WhatsApp Hotline:'}</span>
                </div>
                <div className="pl-5 flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/${companyInfo.phoneRaw}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-700 hover:text-emerald-800 font-bold hover:underline text-xs flex items-center gap-1"
                  >
                    <span>{companyInfo.phone}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="space-y-1 pt-3 border-t border-slate-200">
                <div className="font-bold text-slate-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{isEn ? 'Official Website:' : 'Website Resmi:'}</span>
                </div>
                <div className="pl-5">
                  <span className="text-slate-800 font-mono font-medium">{companyInfo.website}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 leading-normal flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <span>
                {isEn
                  ? 'All information and system requirements you share are kept strictly confidential under B2B professional ethics.'
                  : 'Informasi dan rencana kebutuhan sistem yang Anda sampaikan dijaga kerahasiaannya dengan standar etika kerahasiaan profesional B2B.'}
              </span>
            </div>
          </div>

          {/* Kolom Kanan */}
          <div className="lg:col-span-7">
            <div className="bg-white text-slate-900 p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200">
              {submissionSuccess ? (
                <div className="space-y-6 py-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {isEn
                        ? 'Consultation Request Verified'
                        : 'Permintaan Konsultasi Telah Terverifikasi'}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {isEn ? (
                        <>
                          Thank you, <b>{formData.fullName}</b> from <b>{formData.organization}</b>. Your consultation brief has been prepared for PT. Intech Multi Solusi.
                        </>
                      ) : (
                        <>
                          Terima kasih atas kepercayaan Anda, <b>{formData.fullName}</b> dari{' '}
                          <b>{formData.organization}</b>. Formulir kebutuhan sistem Anda telah dicatat oleh sistem PT. Intech Multi Solusi.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2 font-sans">
                    <div className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">
                      {isEn ? 'Submitted Brief Summary:' : 'Ringkasan Kebutuhan yang Diajukan:'}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-slate-600">
                      <div>
                        {isEn ? 'Org:' : 'Instansi:'}{' '}
                        <span className="font-semibold text-slate-900">{formData.organization}</span>
                      </div>
                      <div>
                        {isEn ? 'Solution:' : 'Solusi:'}{' '}
                        <span className="font-semibold text-sky-700">{formData.solution}</span>
                      </div>
                      <div>
                        {isEn ? 'Phone:' : 'Kontak:'}{' '}
                        <span className="font-semibold text-slate-900">{formData.phone}</span>
                      </div>
                      <div>
                        Email: <span className="font-semibold text-slate-900">{formData.email}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <a
                      href={`https://wa.me/${companyInfo.phoneRaw}?text=${getWhatsAppMessage()}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>
                        {isEn
                          ? 'Send Directly to WhatsApp Consultant Hotline'
                          : 'Teruskan Langsung ke WhatsApp Hotline Konsultan'}
                      </span>
                    </a>

                    <div className="flex gap-2">
                      <button
                        onClick={handleCopySummary}
                        className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        {copiedSummary ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {copiedSummary
                            ? isEn
                              ? 'Summary Copied'
                              : 'Ringkasan Disalin'
                            : isEn
                            ? 'Copy Form Summary'
                            : 'Salin Ringkasan Form'}
                        </span>
                      </button>

                      <button
                        onClick={handleReset}
                        className="px-4 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl transition-all"
                      >
                        {isEn ? 'Submit Another' : 'Kirim Form Lain'}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {isEn
                        ? 'Technical Consultation Request Form'
                        : 'Formulir Permintaan Konsultasi Teknis'}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {isEn
                        ? 'Complete the form below so our consultants can prepare tailored recommendations before your demo session.'
                        : 'Silakan lengkapi formulir berikut agar konsultan kami dapat mempelajari kebutuhan faskes Anda sebelum sesi presentasi/demo.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {isEn ? 'Full Name *' : 'Nama Lengkap *'}
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder={isEn ? 'e.g. Dr. Budi Santoso, Sp.PK' : 'Contoh: dr. Budi Santoso, Sp.PK'}
                        className={`w-full text-xs p-3 rounded-xl border bg-slate-50 focus:bg-white focus:outline-none transition-colors ${
                          errors.fullName
                            ? 'border-rose-500 ring-1 ring-rose-500'
                            : 'border-slate-300 focus:border-sky-500'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {isEn ? 'Hospital / Organization Name *' : 'Nama Rumah Sakit / Perusahaan *'}
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder={isEn ? 'Hospital / Lab / Clinic / Corp' : 'RS / Laboratorium / Klinik / PT'}
                        className={`w-full text-xs p-3 rounded-xl border bg-slate-50 focus:bg-white focus:outline-none transition-colors ${
                          errors.organization
                            ? 'border-rose-500 ring-1 ring-rose-500'
                            : 'border-slate-300 focus:border-sky-500'
                        }`}
                      />
                      {errors.organization && (
                        <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.organization}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {isEn ? 'Job Title / Role' : 'Jabatan / Peran'}
                      </label>
                      <input
                        type="text"
                        value={formData.jobTitle}
                        onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                        placeholder={
                          isEn ? 'Hospital Director / Lab Head / IT Manager' : 'Direktur RS / Kepala Lab / Manajer IT'
                        }
                        className="w-full text-xs p-3 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {isEn ? 'Organization Type' : 'Jenis Organisasi'}
                      </label>
                      <select
                        value={formData.orgType}
                        onChange={(e) => setFormData({ ...formData, orgType: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-500 transition-colors"
                      >
                        <option value="Rumah Sakit Umum / Khusus">
                          {isEn ? 'General / Specialty Hospital' : 'Rumah Sakit Umum / Khusus'}
                        </option>
                        <option value="Laboratorium Klinik / Diagnostik">
                          {isEn ? 'Clinical / Diagnostic Laboratory' : 'Laboratorium Klinik / Diagnostik'}
                        </option>
                        <option value="Klinik Pratama / Utama / Puskesmas">
                          {isEn ? 'Clinic / Primary Care (Puskesmas)' : 'Klinik Pratama / Utama / Puskesmas'}
                        </option>
                        <option value="Healthcare Group / Jejaring Faskes">
                          {isEn ? 'Healthcare Group / Multi-Branch Network' : 'Healthcare Group / Jejaring Faskes'}
                        </option>
                        <option value="Instansi Pemerintahan / Dinas Kesehatan">
                          {isEn ? 'Government Agency / Health Office' : 'Instansi Pemerintahan / Dinas Kesehatan'}
                        </option>
                        <option value="Perusahaan Swasta / Korporasi">
                          {isEn ? 'Private Enterprise / Corporation' : 'Perusahaan Swasta / Korporasi'}
                        </option>
                        <option value="Lainnya">{isEn ? 'Other' : 'Lainnya'}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {isEn ? 'Business Email *' : 'Email Bisnis / Instansi *'}
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={isEn ? 'name@hospital.co.id' : 'nama@faskes.co.id'}
                        className={`w-full text-xs p-3 rounded-xl border bg-slate-50 focus:bg-white focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-rose-500 ring-1 ring-rose-500'
                            : 'border-slate-300 focus:border-sky-500'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {isEn ? 'Phone / WhatsApp Number *' : 'Nomor Telepon / WhatsApp *'}
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder={isEn ? 'e.g. +62812xxxxxxxx' : 'Contoh: 0812xxxxxxxx'}
                        className={`w-full text-xs p-3 rounded-xl border bg-slate-50 focus:bg-white focus:outline-none transition-colors ${
                          errors.phone
                            ? 'border-rose-500 ring-1 ring-rose-500'
                            : 'border-slate-300 focus:border-sky-500'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isEn ? 'Primary Solution Interest *' : 'Kebutuhan Solusi Utama *'}
                    </label>
                    <select
                      value={formData.solution}
                      onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                      className="w-full text-xs p-3 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-500 transition-colors font-medium text-slate-900"
                    >
                      <option value="Hospital Information System (HIS) — MedikaHIS">
                        Hospital Information System (HIS) — MedikaHIS
                      </option>
                      <option value="Laboratory Information System — MedikaLAB">
                        Laboratory Information System (LIS) — MedikaLAB
                      </option>
                      <option value="Modul Kimia Lingkungan — MedikaEnviro">
                        {isEn
                          ? 'Environmental Chemistry Module — MedikaEnviro'
                          : 'Modul Kimia Lingkungan — MedikaEnviro'}
                      </option>
                      <option value="Analyzer / Medical Device Integration">
                        Analyzer / Medical Device Integration
                      </option>
                      <option value="Custom Software Development">Custom Software Development</option>
                      <option value="Healthcare System Integration">Healthcare System Integration</option>
                      <option value="IT Infrastructure">IT Infrastructure & Security</option>
                      <option value="Digital Transformation Consulting">Digital Transformation Consulting</option>
                      <option value="Other">
                        {isEn ? 'Other (Custom Requirements)' : 'Other (Kebutuhan Khusus Lainnya)'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isEn ? 'Message or Requirement Details *' : 'Pesan atau Deskripsi Kebutuhan *'}
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        isEn
                          ? 'Describe your facility needs, hospital class (Type A–D Pratama), bed count / daily samples, analyzers to connect, or target timeline...'
                          : 'Jelaskan kebutuhan faskes Anda, tipe RS (Tipe A–D Pratama), jumlah bed / volume sampel harian, tipe alat lab yang ingin dihubungkan, atau timeline implementasi...'
                      }
                      className={`w-full text-xs p-3 rounded-xl border bg-slate-50 focus:bg-white focus:outline-none transition-colors ${
                        errors.message
                          ? 'border-rose-500 ring-1 ring-rose-500'
                          : 'border-slate-300 focus:border-sky-500'
                      }`}
                    ></textarea>
                    {errors.message && (
                      <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>{isEn ? 'Validating & Submitting...' : 'Memvalidasi dan Memproses Data...'}</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>
                          {isEn ? 'Submit Consultation Request' : 'Kirim Permintaan Konsultasi'}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
