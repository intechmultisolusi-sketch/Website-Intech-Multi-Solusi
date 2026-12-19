import React, { useState } from 'react';
import {
  Building2,
  FlaskConical,
  Cpu,
  Database,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Network,
  Cable,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SystemIntegrationSectionProps {
  onNavigateContact: () => void;
}

export const SystemIntegrationSection: React.FC<SystemIntegrationSectionProps> = ({
  onNavigateContact,
}) => {
  const { isEn } = useLanguage();
  const [selectedNode, setSelectedNode] = useState<number>(0);

  const integrationNodes = isEn
    ? [
        {
          id: 'hospital',
          title: '1. Hospital / Facility',
          shortLabel: 'Hospital',
          subLabel: 'Admission & ER',
          subtitle: 'Patient Service Touchpoint',
          icon: <Building2 className="w-5 h-5 text-sky-600" />,
          color: '#0284c7',
          bgSoft: '#f0f9ff',
          protocol: 'Registration / Admission',
          details:
            'Patients arrive at outpatient admission or ER. Physicians enter diagnostic orders (laboratory, radiology, prescriptions) inside the hospital information system.',
          role: 'Initiates integrated clinical care orders',
        },
        {
          id: 'his-emr',
          title: '2. MedikaHIS / EMR',
          shortLabel: 'MedikaHIS',
          subLabel: 'EMR & Billing',
          subtitle: 'Hospital Information System',
          icon: <Database className="w-5 h-5 text-blue-600" />,
          color: '#2563eb',
          bgSoft: '#eff6ff',
          protocol: 'RESTful API / HL7 FHIR R4',
          details:
            'MedikaHIS processes billing, verifies coverage (BPJS/private insurance), and automatically dispatches work orders to the laboratory unit.',
          role: 'Verifies coverage, tariffs, and medical record sync',
        },
        {
          id: 'lis-medikalab',
          title: '3. LIS MedikaLAB',
          shortLabel: 'MedikaLAB',
          subLabel: 'Barcode & Order',
          subtitle: 'Laboratory Information System',
          icon: <FlaskConical className="w-5 h-5 text-teal-600" />,
          color: '#0d9488',
          bgSoft: '#f0fdfa',
          protocol: 'Host Query & Barcode Engine',
          details:
            'MedikaLAB receives the order, prints specimen barcodes, routes tubes to phlebotomy, and queues tests for connected diagnostic analyzers.',
          role: 'Manages pre-analytical flow, device routing & tube labeling',
        },
        {
          id: 'analyzer',
          title: '4. Laboratory Analyzer',
          shortLabel: 'Analyzer',
          subLabel: 'Auto Result',
          subtitle: 'Diagnostic Medical Instrument',
          icon: <Cpu className="w-5 h-5 text-amber-600" />,
          color: '#d97706',
          bgSoft: '#fffbeb',
          protocol: 'ASTM E1381/1394 • RS-232 • TCP/IP',
          details:
            'Analyzers (hematology, chemistry, immunology) scan tube barcodes, pull test profiles via Host Query, run assays, and transmit numeric results back to LIS.',
          role: 'Executes specimen testing with zero manual transcription',
        },
        {
          id: 'reporting',
          title: '5. Dashboard & Reporting',
          shortLabel: 'Reporting',
          subLabel: 'EMR & QR PDF',
          subtitle: 'Validation & Distribution',
          icon: <BarChart3 className="w-5 h-5 text-emerald-600" />,
          color: '#059669',
          bgSoft: '#ecfdf5',
          protocol: 'PDF E-Signature & EMR Sync',
          details:
            'Results are verified by lab analysts and validated by pathologists (Sp.PK). QR-verified digital PDF reports sync back into MedikaHIS EMR.',
          role: 'Validated reporting, TAT analytics & clinical archiving',
        },
      ]
    : [
        {
          id: 'hospital',
          title: '1. Rumah Sakit / Faskes',
          shortLabel: 'RS / Faskes',
          subLabel: 'Admisi & IGD',
          subtitle: 'Titik Temu Pelayanan Pasien',
          icon: <Building2 className="w-5 h-5 text-sky-600" />,
          color: '#0284c7',
          bgSoft: '#f0f9ff',
          protocol: 'Pendaftaran / Admisi',
          details:
            'Pasien datang ke admisi poliklinik atau IGD. Dokter menginput order pemeriksaan penunjang (laboratorium, radiologi, resep obat) ke dalam sistem informasi rumah sakit.',
          role: 'Inisiasi order pelayanan klinis terpadu',
        },
        {
          id: 'his-emr',
          title: '2. MedikaHIS / EMR',
          shortLabel: 'MedikaHIS',
          subLabel: 'RME & Billing',
          subtitle: 'Sistem Informasi Rumah Sakit',
          icon: <Database className="w-5 h-5 text-blue-600" />,
          color: '#2563eb',
          bgSoft: '#eff6ff',
          protocol: 'RESTful API / HL7 FHIR R4',
          details:
            'MedikaHIS memproses billing tindakan, memverifikasi jaminan pasien (BPJS/Asuransi Swasta), dan secara otomatis mengirimkan rujukan work order ke instalasi laboratorium terkait.',
          role: 'Verifikasi jaminan, tarif, dan sinkronisasi rekam medis pasien',
        },
        {
          id: 'lis-medikalab',
          title: '3. LIS MedikaLAB',
          shortLabel: 'MedikaLAB',
          subLabel: 'Barcode & Order',
          subtitle: 'Sistem Informasi Laboratorium',
          icon: <FlaskConical className="w-5 h-5 text-teal-600" />,
          color: '#0d9488',
          bgSoft: '#f0fdfa',
          protocol: 'Host Query & Barcode Engine',
          details:
            'MedikaLAB menerima order, mencetak barcode spesimen, mengarahkan sampel ke meja flebotomi atau preparasi, dan menyiapkan alur transfer data ke mesin uji analitik.',
          role: 'Manajemen alur pra-analitik, penjadwalan alat, dan penomoran tabung',
        },
        {
          id: 'analyzer',
          title: '4. Laboratory Analyzer',
          shortLabel: 'Analyzer',
          subLabel: 'Hasil Otomatis',
          subtitle: 'Instrumen Medis & Diagnostik',
          icon: <Cpu className="w-5 h-5 text-amber-600" />,
          color: '#d97706',
          bgSoft: '#fffbeb',
          protocol: 'ASTM E1381/1394 • RS-232 • TCP/IP',
          details:
            'Alat laboratorium (hematologi, kimia darah, imunologi) membaca barcode tabung, menarik profil pemeriksaan via Host Query, menjalankan pengujian, dan mentransmisikan nilai hasil kembali ke LIS.',
          role: 'Eksekusi pengujian spesimen dan penangkapan hasil numerik tanpa ketik manual',
        },
        {
          id: 'reporting',
          title: '5. Dashboard & Reporting',
          shortLabel: 'Pelaporan',
          subLabel: 'RME & PDF QR',
          subtitle: 'Validasi & Distribusi Hasil',
          icon: <BarChart3 className="w-5 h-5 text-emerald-600" />,
          color: '#059669',
          bgSoft: '#ecfdf5',
          protocol: 'PDF E-Signature & EMR Sync',
          details:
            'Hasil diverifikasi analis medis dan divalidasi dokter spesialis patologi klinik. Lembar hasil digital ber-QR Code diterbitkan dan tersinkronisasi kembali ke rekam medis MedikaHIS.',
          role: 'Pelaporan tervalidasi, analitik TAT, dan pengarsipan data klinis',
        },
      ];

  const integrationAreas = isEn
    ? [
        {
          title: 'Healthcare System Integration',
          desc: 'Connecting outpatient, inpatient, pharmacy, billing, logistics, and EMR subsystems into one unified dataset.',
        },
        {
          title: 'Laboratory Analyzer Integration',
          desc: 'Interfacing hematology, clinical chemistry, electrolyte, and urine analyzers with MedikaLAB LIS via industry standards.',
        },
        {
          title: 'Medical Device Integration',
          desc: 'Connecting bedside monitors, ECGs, and diagnostic devices directly into digital clinical observation charts.',
        },
        {
          title: 'API & Middleware Development',
          desc: 'Building secure middleware layers bridging legacy hospital software with modern microservice platforms.',
        },
        {
          title: 'HL7 and FHIR Integration',
          desc: 'Implementing global interoperability standards HL7 and FHIR R4 including SATUSEHAT readiness.',
        },
        {
          title: 'Enterprise Application Integration',
          desc: 'Connecting clinical operations with ERP systems, payroll, and corporate accounting software.',
        },
        {
          title: 'Data Centralization',
          desc: 'Consolidating distributed databases from multi-branch hospitals or labs into a central data warehouse.',
        },
        {
          title: 'Infrastructure Integration',
          desc: 'Aligning on-premise servers, isolated medical VLANs, serial-to-LAN hardware converters, and scheduled backups.',
        },
      ]
    : [
        {
          title: 'Healthcare System Integration',
          desc: 'Menghubungkan subsistem poli, rawat inap, farmasi, kasir, logistik, dan rekam medis elektronik dalam satu kesatuan data.',
        },
        {
          title: 'Laboratory Analyzer Integration',
          desc: 'Interfacing instrumen hematologi, kimia darah, elektrolit, dan urin dengan LIS MedikaLAB menggunakan format standar industri.',
        },
        {
          title: 'Medical Device Integration',
          desc: 'Konektivitas alat monitor tanda vital (bedside monitor), ECG, dan perangkat diagnostik ke dalam lembar observasi klinis.',
        },
        {
          title: 'API & Middleware Development',
          desc: 'Pembangunan lapisan penengah (middleware) yang mengamankan transmisi data antarsistem legacy dengan arsitektur modern.',
        },
        {
          title: 'HL7 and FHIR Integration',
          desc: 'Penerapan standar interoperabilitas internasional Health Level Seven (HL7) dan Fast Healthcare Interoperability Resources (FHIR).',
        },
        {
          title: 'Enterprise Application Integration',
          desc: 'Integrasi sistem operasional kesehatan dengan software ERP, sistem penggajian, dan aplikasi akuntansi korporat.',
        },
        {
          title: 'Data Centralization',
          desc: 'Konsolidasi basis data terdistribusi dari multi-cabang rumah sakit atau laboratorium ke dalam data warehouse terpusat.',
        },
        {
          title: 'Infrastructure Integration',
          desc: 'Penyelarasan server on-premise, jaringan VLAN medis yang terisolasi, hardware converter serial-to-LAN, dan backup berkala.',
        },
      ];

  const arrowLabels = isEn
    ? ['Order', 'HL7 / API', 'Host Query', 'Result']
    : ['Order', 'HL7 / API', 'Host Query', 'Hasil Uji'];

  return (
    <section className="py-24 bg-white text-slate-800 relative overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Cable className="w-3.5 h-3.5 text-sky-600" />
            <span>{isEn ? 'Connectivity & Integration Engineering' : 'Konektivitas & Rekayasa Integrasi'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Connecting Systems, Devices, and Data
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {isEn
              ? 'PT. Intech Multi Solusi connects information systems, medical devices, databases, enterprise apps, and IT infrastructure into a harmonious, efficient digital ecosystem.'
              : 'PT. Intech Multi Solusi memiliki kapabilitas dalam mengintegrasikan sistem informasi, perangkat kesehatan, database, aplikasi enterprise, dan infrastruktur IT agar tercipta ekosistem digital yang harmonis dan efisien.'}
          </p>
        </div>

        {/* Diagram Konseptual Interaktif */}
        <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-16">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-slate-200 pb-5 mb-8">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Network className="w-5 h-5 text-sky-600" />
                <span>
                  {isEn
                    ? 'Integrated Flow Diagram (Conceptual)'
                    : 'Diagram Alur Integrasi Terpadu (Konseptual)'}
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {isEn
                  ? 'Click each node in the vector diagram or step bar below to inspect its role and integration flow.'
                  : 'Klik setiap simpul pada gambar vektor atau kartu di bawah untuk melihat peran dan alur integrasinya.'}
              </p>
            </div>
            <span className="text-[11px] font-mono text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full font-bold self-start sm:self-auto">
              {isEn ? 'Visual Flow Architecture' : 'Visualisasi Alur Terpadu'}
            </span>
          </div>

          {/* Interactive Vector Flow Diagram (SVG) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 mb-6 shadow-xs overflow-x-auto">
            <svg
              viewBox="0 0 1000 220"
              className="w-full min-w-[700px] h-auto select-none"
              role="img"
              aria-label={
                isEn
                  ? 'Integrated Healthcare Data Flow Vector Diagram'
                  : 'Diagram Vektor Alur Integrasi Sistem Kesehatan Terpadu'
              }
            >
              <defs>
                <marker
                  id="arrowActive"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
                </marker>
                <marker
                  id="arrowMuted"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
                </marker>
                <marker
                  id="arrowReturn"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                </marker>
              </defs>

              {/* Subtle grid backdrop */}
              <rect x="0" y="0" width="1000" height="220" rx="14" fill="#f8fafc" />

              {/* Forward Connector Arrows between Nodes */}
              {[0, 1, 2, 3].map((i) => {
                const startX = 164 + i * 200;
                const endX = startX + 52;
                const isLit = selectedNode === i || selectedNode === i + 1;
                return (
                  <g key={i}>
                    <line
                      x1={startX}
                      y1={92}
                      x2={endX}
                      y2={92}
                      stroke={isLit ? '#0284c7' : '#cbd5e1'}
                      strokeWidth={isLit ? 3 : 2}
                      markerEnd={isLit ? 'url(#arrowActive)' : 'url(#arrowMuted)'}
                    />
                    <rect
                      x={startX - 2}
                      y={60}
                      width={56}
                      height={20}
                      rx="6"
                      fill={isLit ? '#e0f2fe' : '#f1f5f9'}
                      stroke={isLit ? '#7dd3fc' : '#e2e8f0'}
                    />
                    <text
                      x={startX + 26}
                      y={73}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fill={isLit ? '#0369a1' : '#64748b'}
                    >
                      {arrowLabels[i]}
                    </text>
                  </g>
                );
              })}

              {/* Feedback Loop: Reporting back to MedikaHIS EMR */}
              <path
                d="M 900 144 L 900 176 Q 900 186 890 186 L 310 186 Q 300 186 300 176 L 300 148"
                fill="none"
                stroke="#0d9488"
                strokeWidth="2"
                strokeDasharray="6 4"
                markerEnd="url(#arrowReturn)"
              />
              <rect x="460" y="174" width="280" height="24" rx="12" fill="#f0fdfa" stroke="#99f6e4" />
              <text
                x="600"
                y="189"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fill="#0f766e"
              >
                {isEn
                  ? 'Automatic Result Sync back to MedikaHIS EMR'
                  : 'Sinkronisasi Otomatis Hasil Validasi ke RME MedikaHIS'}
              </text>

              {/* External National Bridging Pill (SATUSEHAT / BPJS) */}
              <line x1="300" y1="38" x2="300" y2="22" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 3" />
              <rect x="206" y="8" width="188" height="22" rx="11" fill="#e0f2fe" stroke="#7dd3fc" />
              <text
                x="300"
                y="22.5"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fill="#0369a1"
              >
                SATUSEHAT FHIR R4 • BPJS
              </text>

              {/* 5 Vector Nodes */}
              {integrationNodes.map((node, i) => {
                const x = 32 + i * 200;
                const y = 42;
                const isSelected = selectedNode === i;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNode(i)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x}
                      y={y}
                      width="132"
                      height="100"
                      rx="16"
                      fill={isSelected ? node.bgSoft : '#ffffff'}
                      stroke={isSelected ? node.color : '#cbd5e1'}
                      strokeWidth={isSelected ? 3 : 1.5}
                    />
                    {/* Step Number Badge */}
                    <circle
                      cx={x + 114}
                      cy={y + 18}
                      r="10"
                      fill={isSelected ? node.color : '#e2e8f0'}
                    />
                    <text
                      x={x + 114}
                      y={y + 21.5}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="800"
                      fontFamily="JetBrains Mono, monospace"
                      fill={isSelected ? '#ffffff' : '#475569'}
                    >
                      0{i + 1}
                    </text>

                    {/* Vector Icon Glyph inside each node */}
                    <g transform={`translate(${x + 50}, ${y + 16})`}>
                      {i === 0 && (
                        <>
                          <rect x="4" y="6" width="24" height="24" rx="3" fill="none" stroke={node.color} strokeWidth="2.2" />
                          <path d="M16 12 v10 M11 17 h10" stroke={node.color} strokeWidth="2.4" strokeLinecap="round" />
                        </>
                      )}
                      {i === 1 && (
                        <>
                          <ellipse cx="16" cy="10" rx="11" ry="4.5" fill="none" stroke={node.color} strokeWidth="2.2" />
                          <path d="M5 10 v12 c0 2.5 5 4.5 11 4.5 s11-2 11-4.5 v-12" fill="none" stroke={node.color} strokeWidth="2.2" />
                          <path d="M5 16 c0 2.5 5 4.5 11 4.5 s11-2 11-4.5" fill="none" stroke={node.color} strokeWidth="2" />
                        </>
                      )}
                      {i === 2 && (
                        <>
                          <path d="M12 6 h8 M14 6 v8 l-6 12 a2 2 0 0 0 1.8 3 h12.4 a2 2 0 0 0 1.8-3 l-6-12 v-8" fill="none" stroke={node.color} strokeWidth="2.2" strokeLinejoin="round" />
                          <line x1="10" y1="22" x2="22" y2="22" stroke={node.color} strokeWidth="2" />
                        </>
                      )}
                      {i === 3 && (
                        <>
                          <rect x="8" y="8" width="16" height="16" rx="2.5" fill="none" stroke={node.color} strokeWidth="2.2" />
                          <rect x="13" y="13" width="6" height="6" rx="1" fill={node.color} />
                          <path d="M12 4 v4 M20 4 v4 M12 24 v4 M20 24 v4 M4 12 h4 M4 20 h4 M24 12 h4 M24 20 h4" stroke={node.color} strokeWidth="2" strokeLinecap="round" />
                        </>
                      )}
                      {i === 4 && (
                        <>
                          <rect x="4" y="6" width="24" height="22" rx="3" fill="none" stroke={node.color} strokeWidth="2.2" />
                          <path d="M10 22 v-5 M16 22 v-10 M22 22 v-7" stroke={node.color} strokeWidth="2.6" strokeLinecap="round" />
                        </>
                      )}
                    </g>

                    {/* Labels */}
                    <text
                      x={x + 66}
                      y={y + 66}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="800"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fill="#0f172a"
                    >
                      {node.shortLabel}
                    </text>
                    <text
                      x={x + 66}
                      y={y + 82}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fill={isSelected ? node.color : '#64748b'}
                    >
                      {node.subLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Stepper Horizontal Node Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-6">
            {integrationNodes.map((node, index) => (
              <button
                key={node.id}
                onClick={() => setSelectedNode(index)}
                className={`p-3.5 rounded-2xl text-left border transition-all flex flex-col justify-between relative ${
                  selectedNode === index
                    ? 'bg-white border-sky-500 shadow-md scale-[1.02]'
                    : 'bg-white/80 border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">{node.icon}</div>
                    <span className="text-[10px] font-mono font-bold text-slate-400">0{index + 1}</span>
                  </div>
                  <div className="text-xs font-extrabold text-slate-900 mb-0.5 line-clamp-1">{node.title}</div>
                  <div className="text-[10px] text-slate-500 line-clamp-1">{node.subtitle}</div>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] font-mono font-bold text-sky-700">
                  {selectedNode === index
                    ? isEn
                      ? '● Selected'
                      : '● Terpilih'
                    : isEn
                    ? 'View Details'
                    : 'Klik Detail'}
                </div>
              </button>
            ))}
          </div>

          {/* Selected Node Detail Card (no payload box) */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  {integrationNodes[selectedNode].icon}
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-900">
                    {integrationNodes[selectedNode].title} — {integrationNodes[selectedNode].subtitle}
                  </h4>
                  <div className="text-xs text-sky-700 font-mono font-bold">
                    {isEn ? 'Protocol:' : 'Protokol:'} {integrationNodes[selectedNode].protocol}
                  </div>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-600 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 font-medium">
                {isEn ? `Phase ${selectedNode + 1} of 5` : `Fase ${selectedNode + 1} dari 5`}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {integrationNodes[selectedNode].details}
            </p>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono block">
                {isEn ? 'Key Role in Workflow:' : 'Peran Kunci dalam Alur:'}
              </span>
              <p className="text-xs sm:text-sm text-teal-800 font-semibold">
                {integrationNodes[selectedNode].role}
              </p>
            </div>

            <div className="text-[11px] text-slate-500 pt-1 italic">
              {isEn
                ? '* This conceptual flow diagram illustrates integration architectures adaptable to your facility’s existing systems.'
                : '* Diagram alur di atas bersifat konseptual untuk mengilustrasikan model arsitektur integrasi yang dapat diimplementasikan berdasarkan kebutuhan dan kompatibilitas sistem instansi Anda.'}
            </div>
          </div>
        </div>

        {/* 8 Area Solusi Integrasi */}
        <div>
          <h3 className="text-xl font-extrabold text-slate-900 text-center mb-8">
            {isEn ? 'System Integration Engineering Areas' : 'Area Solusi Rekayasa Integrasi Sistem'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrationAreas.map((sol, idx) => (
              <div
                key={idx}
                className="bg-slate-50 p-5 rounded-2xl border border-slate-200 hover:border-sky-500 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center font-mono font-bold text-xs mb-3 border border-sky-200">
                    {idx + 1}
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 mb-2">{sol.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{sol.desc}</p>
                </div>
                <div className="text-[10px] text-teal-700 font-mono flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{isEn ? 'Full Customization Support' : 'Dukungan Kustomisasi Penuh'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={onNavigateContact}
            className="px-8 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md inline-flex items-center gap-2"
          >
            <span>
              {isEn ? 'Consult Your Integration Needs' : 'Konsultasikan Kebutuhan Integrasi Sistem'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
