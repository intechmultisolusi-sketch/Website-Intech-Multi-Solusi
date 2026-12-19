import React from 'react';
import {
  Code2,
  Globe,
  Smartphone,
  Building,
  Share2,
  Cpu,
  Cloud,
  BarChart,
  Workflow,
  Palette,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { getCustomSoftwareServices } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';

interface CustomSoftwareSectionProps {
  onNavigateContact: () => void;
}

export const CustomSoftwareSection: React.FC<CustomSoftwareSectionProps> = ({
  onNavigateContact,
}) => {
  const { language, isEn } = useLanguage();
  const services = getCustomSoftwareServices(language);

  const getServiceIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Code2 className="w-5 h-5 text-sky-600" />;
      case 1:
        return <Globe className="w-5 h-5 text-sky-600" />;
      case 2:
        return <Smartphone className="w-5 h-5 text-sky-600" />;
      case 3:
        return <Building className="w-5 h-5 text-sky-600" />;
      case 4:
        return <Share2 className="w-5 h-5 text-sky-600" />;
      case 5:
        return <Cpu className="w-5 h-5 text-sky-600" />;
      case 6:
        return <Cloud className="w-5 h-5 text-sky-600" />;
      case 7:
        return <BarChart className="w-5 h-5 text-sky-600" />;
      case 8:
        return <Workflow className="w-5 h-5 text-sky-600" />;
      case 9:
        return <Palette className="w-5 h-5 text-sky-600" />;
      default:
        return <Code2 className="w-5 h-5 text-sky-600" />;
    }
  };

  const softwarePrinciples = isEn
    ? [
        { name: 'Scalability', desc: 'Modular architecture ready to grow with rising transactions and branch expansion.' },
        { name: 'Reliability', desc: 'Stable systems with fault tolerance mechanisms and guaranteed database integrity.' },
        { name: 'Security', desc: 'Sensitive medical data encryption, role-based access control (RBAC), and full audit logs.' },
        { name: 'Usability', desc: 'Ergonomic interfaces tailored for clinicians and professionals without navigation clutter.' },
        { name: 'Integration', desc: 'Open API design for connecting diagnostic devices and third-party platforms.' },
      ]
    : [
        { name: 'Scalability', desc: 'Arsitektur modular yang siap tumbuh seiring peningkatan volume transaksi dan ekspansi cabang faskes.' },
        { name: 'Reliability', desc: 'Sistem stabil dengan mekanisme penanganan kegagalan (fault tolerance) dan integritas transaksi database terjamin.' },
        { name: 'Security', desc: 'Penerapan standar enkripsi data sensitif medis, otorisasi berbasis peran (RBAC), dan jejak audit (audit log).' },
        { name: 'Usability', desc: 'Antarmuka dirancang ergonomis bagi tenaga medis dan profesional tanpa kerumitan navigasi yang tidak perlu.' },
        { name: 'Integration', desc: 'Terbuka untuk dihubungkan dengan perangkat medis diagnostik maupun aplikasi pihak ketiga via API terstandarisasi.' },
      ];

  const methodologySteps = isEn
    ? [
        { num: '01', title: 'Requirement Gathering', desc: 'Deep discovery sessions with frontline users and executive stakeholders.' },
        { num: '02', title: 'Business Process Analysis', desc: 'Workflow modeling, bottleneck discovery, and digital SOP blueprint.' },
        { num: '03', title: 'UI/UX Design', desc: 'Interactive wireframes and ergonomic mockups tailored for fast daily use.' },
        { num: '04', title: 'Software Development', desc: 'Clean, maintainable code built on battle-tested modern architecture.' },
        { num: '05', title: 'System Integration', desc: 'API bridges linking lab instruments, databases, and external partners.' },
        { num: '06', title: 'Testing & Validation', desc: 'Comprehensive UAT, stress testing, data integrity & security audits.' },
        { num: '07', title: 'Deployment', desc: 'On-premise or cloud rollout executed with zero-downtime protocols.' },
        { num: '08', title: 'Training & Support', desc: 'Hands-on training for clinical/office staff plus ongoing technical SLA.' },
      ]
    : [
        { num: '01', title: 'Requirement Gathering', desc: 'Penggalian kebutuhan mendalam bersama pengguna langsung dan pembuat keputusan.' },
        { num: '02', title: 'Business Process Analysis', desc: 'Pemodelan alur kerja, identifikasi bottleneck, dan perancangan SOP digital.' },
        { num: '03', title: 'UI/UX Design', desc: 'Penyusunan wireframe interaktif dan mockup antarmuka yang ergonomis bagi user.' },
        { num: '04', title: 'Software Development', desc: 'Penulisan kode berkualitas tinggi (clean code) dengan arsitektur teruji.' },
        { num: '05', title: 'System Integration', desc: 'Pemasangan jembatan API antarmuka ke alat lab, database, atau sistem eksternal.' },
        { num: '06', title: 'Testing & Validation', desc: 'UAT komprehensif, stress testing, validasi integritas data, dan audit keamanan.' },
        { num: '07', title: 'Deployment', desc: 'Instalasi di server produksi on-premise atau cloud dengan zero downtime protocol.' },
        { num: '08', title: 'Training & Support', desc: 'Pelatihan langsung untuk tenaga medis/staf serta jaminan pendampingan teknis.' },
      ];

  return (
    <section className="py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/80 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Code2 className="w-3.5 h-3.5 text-sky-600" />
            <span>{isEn ? 'Integrated Software Engineering' : 'Rekayasa Perangkat Lunak Terpadu'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Software Solutions Designed for Your Business
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {isEn
              ? 'Every organization operates uniquely. We engineer custom software tailored around your real workflows, compliance standards, and strategic goals.'
              : 'Setiap organisasi memiliki kebutuhan operasional yang berbeda. Kami mengembangkan perangkat lunak yang dirancang berdasarkan kebutuhan, workflow, dan tujuan bisnis klien.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {softwarePrinciples.map((item, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-1.5">
              <div className="text-xs font-black font-mono text-sky-600">0{idx + 1}</div>
              <h3 className="font-extrabold text-sm text-slate-900">{item.name}</h3>
              <p className="text-[11px] text-slate-600 leading-normal">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mb-20">
          <div className="flex items-center justify-between mb-8 border-b border-slate-200 pb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                {isEn ? '10 Custom Software Engineering Services' : '10 Layanan Rekayasa Perangkat Lunak'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {isEn
                  ? 'Purpose-built software configured to your organization’s business processes.'
                  : 'Solusi custom terkonfigurasi sesuai proses bisnis instansi Anda.'}
              </p>
            </div>
            <span className="text-xs font-mono text-sky-600 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-100 font-bold hidden sm:inline-block">
              Clean Architecture
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((serv, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-sky-500 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    {getServiceIcon(index)}
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">
                    {serv.name}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{serv.desc}</p>
                </div>
                <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1.5 pt-3 border-t border-slate-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                  <span>Requirement-Driven Engineering</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-bold text-sky-600 uppercase tracking-wider block mb-1">
              {isEn ? 'Engineering Standards & Methodology' : 'Standar Rekayasa & Metodologi'}
            </span>
            <h3 className="text-2xl font-bold text-slate-900">
              {isEn ? 'Our 8-Stage Development Approach' : '8 Tahapan Pendekatan Pengembangan Kami'}
            </h3>
            <p className="text-xs text-slate-600 mt-2">
              {isEn
                ? 'We apply a transparent, measurable software development lifecycle (SDLC) to guarantee timely delivery and reliable go-live performance.'
                : 'Kami menerapkan siklus hidup pengembangan perangkat lunak (SDLC) yang transparan dan terukur untuk menjamin ketepatan waktu serta keandalan sistem saat go-live.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {methodologySteps.map((step, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 relative">
                <span className="text-2xl font-black font-mono text-sky-600 block mb-2">{step.num}</span>
                <h4 className="font-extrabold text-sm text-slate-900 mb-1">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-normal">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-600">
              {isEn
                ? 'Have a custom software specification or concept you want to build?'
                : 'Punya spesifikasi atau rancangan perangkat lunak khusus yang ingin Anda kembangkan?'}
            </span>
            <button
              onClick={onNavigateContact}
              className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm shrink-0 flex items-center gap-2"
            >
              <span>{isEn ? 'Discuss Software Project' : 'Diskusikan Kebutuhan Software'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
