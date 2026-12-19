import React from 'react';
import {
  Server,
  ShieldCheck,
  Cloud,
  Network,
  Cpu,
  FileCheck2,
  Compass,
  Workflow,
  Wrench,
  CheckCircle2,
  ArrowRight,
  HardDrive,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ITSolutionsSectionProps {
  onNavigateContact: () => void;
}

export const ITSolutionsSection: React.FC<ITSolutionsSectionProps> = ({
  onNavigateContact,
}) => {
  const { isEn } = useLanguage();

  const itServices = isEn
    ? [
        {
          title: 'IT Infrastructure & Data Center',
          icon: <Server className="w-5 h-5 text-sky-600" />,
          desc: 'Server room planning, rack server provisioning, high-availability storage, and UPS power redundancy for 24/7 uptime.',
        },
        {
          title: 'Network & Medical VLAN Setup',
          icon: <Network className="w-5 h-5 text-sky-600" />,
          desc: 'Structured LAN cabling, managed switches, and isolated Virtual LAN segmentation separating medical devices from public traffic.',
        },
        {
          title: 'Cyber Security & Data Protection',
          icon: <ShieldCheck className="w-5 h-5 text-sky-600" />,
          desc: 'Perimeter firewalls, encrypted traffic, endpoint defense, and routine safeguards preventing medical record data breaches.',
        },
        {
          title: 'Cloud Computing & Hybrid Deployment',
          icon: <Cloud className="w-5 h-5 text-sky-600" />,
          desc: 'High-performance private or public cloud setups aligned with healthcare data residency regulations.',
        },
        {
          title: 'Server Virtualization',
          icon: <HardDrive className="w-5 h-5 text-sky-600" />,
          desc: 'Virtualization (VMware / Proxmox) maximizing hardware utilization and accelerating snapshot disaster recovery.',
        },
        {
          title: 'System & Architecture Assessment',
          icon: <FileCheck2 className="w-5 h-5 text-sky-600" />,
          desc: 'In-depth audits of existing performance, database load, network vulnerabilities, and go-live readiness.',
        },
        {
          title: 'Digital Transformation Consulting',
          icon: <Compass className="w-5 h-5 text-sky-600" />,
          desc: 'Strategic roadmaps guiding hospitals, clinics, or enterprises from paper workflows to streamlined digital operations.',
        },
        {
          title: 'IT Strategy & Governance',
          icon: <Workflow className="w-5 h-5 text-sky-600" />,
          desc: 'SOP drafting for IT operations, license management, and information compliance governance.',
        },
        {
          title: 'Business Process Improvement',
          icon: <Cpu className="w-5 h-5 text-sky-600" />,
          desc: 'Efficiency analysis removing redundant paperwork, cutting service turnaround times, and elevating patient satisfaction.',
        },
        {
          title: 'Technical Support & Maintenance',
          icon: <Wrench className="w-5 h-5 text-sky-600" />,
          desc: 'Scheduled preventive maintenance, uptime monitoring, rapid incident response, and ongoing security patches.',
        },
      ]
    : [
        {
          title: 'IT Infrastructure & Data Center',
          icon: <Server className="w-5 h-5 text-sky-600" />,
          desc: 'Perancangan ruang server, pengadaan rack server, storage berkeandalan tinggi, dan tata kelola kelistrikan UPS untuk menjamin ketersediaan sistem 24/7.',
        },
        {
          title: 'Network & Medical VLAN Setup',
          icon: <Network className="w-5 h-5 text-sky-600" />,
          desc: 'Penataan kabel terstruktur (LAN), switch manageable, dan segmentasi Virtual LAN khusus untuk memisahkan lalu lintas alat medis dari jaringan publik.',
        },
        {
          title: 'Cyber Security & Data Protection',
          icon: <ShieldCheck className="w-5 h-5 text-sky-600" />,
          desc: 'Implementasi firewall perimeter, enkripsi lalu lintas data, proteksi endpoint, serta prosedur rutin mitigasi kebocoran data rekam medis.',
        },
        {
          title: 'Cloud Computing & Hybrid Deployment',
          icon: <Cloud className="w-5 h-5 text-sky-600" />,
          desc: 'Konfigurasi lingkungan private cloud atau public cloud berkinerja tinggi yang diselaraskan dengan kebutuhan regulasi lokasi data kesehatan.',
        },
        {
          title: 'Server Virtualization',
          icon: <HardDrive className="w-5 h-5 text-sky-600" />,
          desc: 'Pemanfaatan teknologi virtualisasi server (seperti VMware / Proxmox) untuk mengoptimalkan utilisasi perangkat keras dan mempercepat proses snapshot disaster recovery.',
        },
        {
          title: 'System & Architecture Assessment',
          icon: <FileCheck2 className="w-5 h-5 text-sky-600" />,
          desc: 'Audit mendalam terhadap performa sistem eksisting, beban database, titik kerentanan jaringan, dan kesiapan infrastruktur sebelum go-live sistem baru.',
        },
        {
          title: 'Digital Transformation Consulting',
          icon: <Compass className="w-5 h-5 text-sky-600" />,
          desc: 'Pendampingan strategis dalam memetakan roadmap digitalisasi rumah sakit, klinik, atau korporasi dari proses manual menuju operasional berbasis digital yang efisien.',
        },
        {
          title: 'IT Strategy & Governance',
          icon: <Workflow className="w-5 h-5 text-sky-600" />,
          desc: 'Penyusunan standar operasional prosedur (SOP) pengelolaan IT, manajemen lisensi, dan tata kelola kepatuhan informasi sesuai standar industri.',
        },
        {
          title: 'Business Process Improvement',
          icon: <Cpu className="w-5 h-5 text-sky-600" />,
          desc: 'Analisis efisiensi alur bisnis untuk memangkas birokrasi berulang, mempercepat turnaround time layanan, dan meningkatkan kepuasan pelanggan/pasien.',
        },
        {
          title: 'Technical Support & Maintenance',
          icon: <Wrench className="w-5 h-5 text-sky-600" />,
          desc: 'Dukungan teknis berkala, monitoring performa sistem, penanganan insiden cepat tanggap, dan pembaruan patch keamanan berkelanjutan.',
        },
      ];

  return (
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Server className="w-3.5 h-3.5 text-sky-600" />
            <span>{isEn ? 'Infrastructure & Advisory Foundation' : 'Fondasi Infrastruktur & Konsultasi'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            IT Solutions & Digital Transformation
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {isEn
              ? 'Dependable IT infrastructure and strategic consulting powering reliable healthcare deployments and enterprise operations.'
              : 'Layanan infrastruktur teknologi informasi dan konsultasi strategis yang andal untuk menopang kelancaran implementasi sistem healthcare dan operasional enterprise.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {itServices.map((service, idx) => (
            <div
              key={idx}
              className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 hover:border-sky-500 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white text-slate-800 flex items-center justify-center mb-4 border border-slate-200 shadow-xs group-hover:bg-sky-600 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="font-extrabold text-sm text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">{service.desc}</p>
              </div>
              <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1.5 pt-3 border-t border-slate-200/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>Enterprise Grade Standard</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-white">
              {isEn
                ? 'Need a Server or Hospital Network Infrastructure Audit?'
                : 'Membutuhkan Audit Infrastruktur Server atau Jaringan?'}
            </h3>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              {isEn
                ? 'Our systems and infrastructure specialists are ready to assess your data center readiness, hospital network topology, and bandwidth capacity.'
                : 'Tim spesialis sistem dan infrastruktur PT. Intech Multi Solusi siap membantu memetakan kesiapan data center, topologi jaringan rumah sakit, dan kebutuhan bandwidth sistem Anda.'}
            </p>
          </div>
          <button
            onClick={onNavigateContact}
            className="px-6 py-3.5 bg-sky-600 hover:bg-sky-500 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md shrink-0 flex items-center gap-2"
          >
            <span>{isEn ? 'Consult IT Infrastructure' : 'Konsultasikan Infrastruktur IT'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
