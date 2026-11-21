'use client'

import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { Reveal, StaggerGroup, staggerItemVariants } from '@/components/motion-system'
import { ArrowRight, BriefcaseBusiness, Check, ChevronRight, ClipboardList, FileText, Flower2, MapPin, Plus, Save, Sprout, TrendingUp, Users, X } from 'lucide-react'
export type Farm = { name: string; place: string; status: string; summary: string; image: string; people: number }
export type OwnerSection = 'overview' | 'farms' | 'reports' | 'jobs' | 'supply' | 'analysis'
export type OwnerVacancy = { title: string; farm: string; place: string; type: string; need: string; pay: string; active: boolean; applicants: number }
export type RecoveryReport = { farm: string; condition: string; damage: string; stage: string; needs: string; date: string }
type Props = {
  section: OwnerSection
  setSection: (section: OwnerSection) => void
  farms: Farm[]
  setFarms: (update: (farms: Farm[]) => Farm[]) => void
  vacancies: OwnerVacancy[]
  setVacancies: (update: (vacancies: OwnerVacancy[]) => OwnerVacancy[]) => void
  reports: RecoveryReport[]
  setReports: (update: (reports: RecoveryReport[]) => RecoveryReport[]) => void
  setNotice: (message: string) => void
}

const statuses = ['Butuh dukungan', 'Pemulihan berjalan', 'Mulai pulih', 'Pulih']

export default function OwnerDashboardContent({ section, setSection, farms, setFarms, vacancies, setVacancies, reports, setReports, setNotice }: Props) {
  const [farmFormOpen, setFarmFormOpen] = useState(false)
  const [editingFarm, setEditingFarm] = useState<string | null>(null)
  const [farmName, setFarmName] = useState('')
  const [farmPlace, setFarmPlace] = useState('')
  const [farmStatus, setFarmStatus] = useState(statuses[1])
  const [farmSummary, setFarmSummary] = useState('')
  const [vacancyFormOpen, setVacancyFormOpen] = useState(false)
  const [editingVacancy, setEditingVacancy] = useState<string | null>(null)
  const [vacancyType, setVacancyType] = useState('Harian')
  const [selectedFarm, setSelectedFarm] = useState(farms[0]?.name ?? '')
  const [vacancyTitle, setVacancyTitle] = useState('')
  const [vacancyPlace, setVacancyPlace] = useState('')
  const [vacancyNeed, setVacancyNeed] = useState('')
  const [vacancyPay, setVacancyPay] = useState('')
  const [reportFarm, setReportFarm] = useState(farms[0]?.name ?? '')
  const [condition, setCondition] = useState('')
  const [damage, setDamage] = useState('')
  const [stage, setStage] = useState('Pendataan kondisi')
  const [needs, setNeeds] = useState('')
  const [reportDate, setReportDate] = useState('2026-11-21')
  const [analysisFarm, setAnalysisFarm] = useState(farms[0]?.name ?? '')
  const [analysisReady, setAnalysisReady] = useState(false)
  const [analysisLoading, setAnalysisLoading] = useState(false)
  const [supply, setSupply] = useState([{ name: 'Kopi arabika gelondong merah', quantity: '120 kg', updated: '20 Nov 2026' }, { name: 'Biji kopi kering', quantity: '38 kg', updated: '18 Nov 2026' }])
  const [supplyName, setSupplyName] = useState('')
  const [supplyQuantity, setSupplyQuantity] = useState('')

  const openFarmForm = (farm?: Farm) => {
    setEditingFarm(farm?.name ?? null)
    setFarmName(farm?.name ?? '')
    setFarmPlace(farm?.place ?? '')
    setFarmStatus(farm?.status ?? statuses[1])
    setFarmSummary(farm?.summary ?? '')
    setFarmFormOpen(true)
  }
  const saveFarm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextFarm: Farm = { name: farmName.trim(), place: farmPlace.trim(), status: farmStatus, summary: farmSummary.trim(), image: farms.find(farm => farm.name === editingFarm)?.image ?? '/plantation-wae-rebo.png', people: farms.find(farm => farm.name === editingFarm)?.people ?? 0 }
    if (editingFarm) setFarms(current => current.map(farm => farm.name === editingFarm ? nextFarm : farm))
    else setFarms(current => [...current, nextFarm])
    setNotice(editingFarm ? 'Profil perkebunan berhasil diperbarui (simulasi).' : 'Perkebunan baru berhasil ditambahkan (simulasi).')
    setFarmFormOpen(false)
  }
  const openVacancyForm = (vacancy?: OwnerVacancy) => {
    setEditingVacancy(vacancy?.title ?? null)
    setVacancyTitle(vacancy?.title ?? '')
    setVacancyType(vacancy?.type ?? 'Harian')
    setSelectedFarm(vacancy?.farm ?? farms[0]?.name ?? '')
    setVacancyPlace(vacancy?.place ?? '')
    setVacancyNeed(vacancy?.need ?? '')
    setVacancyPay(vacancy?.pay ?? '')
    setVacancyFormOpen(true)
  }
  const saveVacancy = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: OwnerVacancy = { title: vacancyTitle.trim(), farm: selectedFarm, place: vacancyPlace.trim(), type: vacancyType, need: vacancyNeed.trim(), pay: vacancyPay.trim(), active: true, applicants: 0 }
    if (editingVacancy) setVacancies(current => current.map(item => item.title === editingVacancy ? { ...item, ...next } : item))
    else setVacancies(current => [next, ...current])
    setNotice(editingVacancy ? 'Lowongan berhasil diperbarui dan diterbitkan (simulasi).' : 'Lowongan berhasil diterbitkan (simulasi).')
    setVacancyFormOpen(false)
  }
  const submitReport = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setReports(current => [{ farm: reportFarm, condition: condition.trim(), damage: damage.trim(), stage, needs: needs.trim(), date: reportDate }, ...current])
    setNotice('Laporan pemulihan berhasil disimpan (simulasi).')
    setCondition('')
    setDamage('')
    setNeeds('')
  }
  const runAnalysis = () => {
    setAnalysisReady(false)
    setAnalysisLoading(true)
    window.setTimeout(() => { setAnalysisLoading(false); setAnalysisReady(true) }, 700)
  }
  const currentAnalysisReport = reports.find(report => report.farm === analysisFarm)
  const currentAnalysisFarm = farms.find(farm => farm.name === analysisFarm)
  const completenessChecks = [
    { label: 'Profil dan lokasi kebun', complete: Boolean(currentAnalysisFarm?.place) },
    { label: 'Kondisi tanaman', complete: Boolean(currentAnalysisReport?.condition) },
    { label: 'Kendala terlapor', complete: Boolean(currentAnalysisReport?.damage) },
    { label: 'Tahap pemulihan', complete: Boolean(currentAnalysisReport?.stage) },
    { label: 'Kebutuhan dukungan', complete: Boolean(currentAnalysisReport?.needs) },
    { label: 'Foto dan area terdampak', complete: false },
  ]
  const completeness = Math.round(completenessChecks.filter(item => item.complete).length / completenessChecks.length * 100)
  const analysisRecommendations = [
    { title: currentAnalysisReport?.damage.toLowerCase().includes('drain') ? 'Tinjau saluran air yang dilaporkan' : 'Lengkapi catatan kondisi lapangan', text: currentAnalysisReport?.damage || 'Tambahkan kendala yang terlihat agar tindak lanjut lebih kontekstual.' },
    { title: currentAnalysisReport?.needs ? 'Cocokkan kebutuhan tenaga' : 'Catat kebutuhan tenaga kerja', text: currentAnalysisReport?.needs || 'Tuliskan jumlah dan jenis dukungan yang dibutuhkan kebun.' },
  ]

  if (section === 'farms') return <section className="owner-workspace">
    <OwnerPageTitle eyebrow="PENGELOLAAN KEBUN" title="Perkebunan saya" description="Kelola profil dan pantau status pemulihan kebun yang Anda dampingi." action={<button className="button button-primary" onClick={() => openFarmForm()}><Plus size={16}/> Tambah perkebunan</button>}/>
    {farmFormOpen && <form className="owner-form-card" onSubmit={saveFarm}><div className="owner-form-title"><div><span className="eyebrow">PROFIL PERKEBUNAN</span><h2>{editingFarm ? 'Ubah informasi kebun' : 'Tambah perkebunan'}</h2></div><button className="icon-button" type="button" aria-label="Tutup formulir" onClick={() => setFarmFormOpen(false)}><X size={17}/></button></div><div className="owner-form-grid"><Field label="Nama perkebunan"><input value={farmName} onChange={event => setFarmName(event.target.value)} placeholder="Contoh: Kebun Wae Rebo" required/></Field><Field label="Lokasi"><input value={farmPlace} onChange={event => setFarmPlace(event.target.value)} placeholder="Kecamatan, kabupaten" required/></Field><Field label="Status pemulihan"><select value={farmStatus} onChange={event => setFarmStatus(event.target.value)}>{statuses.map(status => <option key={status}>{status}</option>)}</select></Field><Field label="Ringkasan kondisi"><input value={farmSummary} onChange={event => setFarmSummary(event.target.value)} placeholder="Ceritakan kondisi singkat kebun" required/></Field></div><div className="owner-form-actions"><button className="button button-outline" type="button" onClick={() => setFarmFormOpen(false)}>Batal</button><button className="button button-primary" type="submit"><Save size={15}/> Simpan perkebunan</button></div></form>}
    <div className="owner-table-head"><span>{farms.length} perkebunan</span><span>Semua data pada akun ini bersifat simulasi</span></div><StaggerGroup className="owner-farm-grid">{farms.map(farm => <motion.article variants={staggerItemVariants} className="owner-farm-card" key={farm.name}><div className="owner-farm-image" style={{ backgroundImage: `url(${farm.image})` }}/><div className="owner-farm-detail"><div className="owner-farm-meta"><StatusPill status={farm.status}/><span><MapPin size={13}/>{farm.place}</span></div><h3>{farm.name}</h3><p>{farm.summary}</p><div className="owner-farm-actions"><button className="button button-outline small-button" onClick={() => openFarmForm(farm)}>Ubah profil</button><button className="text-link" onClick={() => { setReportFarm(farm.name); setSection('reports') }}>Buat laporan <ArrowRight size={14}/></button></div></div></motion.article>)}</StaggerGroup>
  </section>

  if (section === 'reports') return <section className="owner-workspace">
    <OwnerPageTitle eyebrow="PEMANTAUAN PEMULIHAN" title="Laporan pemulihan" description="Catat kondisi terkini agar langkah pemulihan dan kebutuhan tenaga lebih mudah dipantau."/>
    <form className="owner-form-card" onSubmit={submitReport}><div className="owner-form-title"><div><span className="eyebrow">LAPORAN LAPANGAN · SIMULASI</span><h2>Catat perkembangan kebun</h2></div><div className="analysis-icon"><ClipboardList size={19}/></div></div><div className="owner-form-grid"><Field label="Perkebunan"><select value={reportFarm} onChange={event => setReportFarm(event.target.value)} required>{farms.map(farm => <option key={farm.name}>{farm.name}</option>)}</select></Field><Field label="Tanggal pembaruan"><input type="date" value={reportDate} onChange={event => setReportDate(event.target.value)} required/></Field><Field label="Kondisi tanaman"><input value={condition} onChange={event => setCondition(event.target.value)} placeholder="Contoh: sebagian tanaman mulai pulih" required/></Field><Field label="Tahap pemulihan"><select value={stage} onChange={event => setStage(event.target.value)}><option>Pendataan kondisi</option><option>Pembersihan lahan</option><option>Perbaikan drainase</option><option>Peremajaan tanaman</option><option>Pemeliharaan dan panen</option></select></Field><Field label="Kerusakan atau kendala" wide><textarea value={damage} onChange={event => setDamage(event.target.value)} placeholder="Jelaskan kerusakan atau kendala yang teramati" rows={3} required/></Field><Field label="Kebutuhan tenaga / dukungan" wide><input value={needs} onChange={event => setNeeds(event.target.value)} placeholder="Contoh: 4 orang untuk pembersihan drainase"/></Field></div><div className="owner-form-actions"><span className="form-helper">Laporan tersimpan di sesi ini sebagai data simulasi.</span><button className="button button-primary" type="submit"><Save size={15}/> Simpan laporan</button></div></form>
    <div className="owner-subheading"><div><h2>Riwayat laporan</h2><p>Pembaruan terbaru dari perkebunan Anda.</p></div><span className="owner-count">{reports.length} laporan</span></div><div className="owner-report-list">{reports.map((report, index) => <article className="owner-report-item" key={`${report.farm}-${report.date}-${index}`}><div className="owner-report-icon"><FileText size={17}/></div><div className="owner-report-copy"><div><b>{report.farm}</b><span className="stage-pill">{report.stage}</span></div><p>{report.condition}{report.damage ? ` · ${report.damage}` : ''}</p><small>{report.date} · {report.needs || 'Belum ada kebutuhan tambahan'}</small></div><ChevronRight size={17}/></article>)}</div>
  </section>

  if (section === 'jobs') return <section className="owner-workspace">
    <OwnerPageTitle eyebrow="KESEMPATAN KERJA" title="Kelola lowongan" description="Buka peluang kerja yang sesuai dengan kebutuhan pemulihan kebun." action={<button className="button button-primary" onClick={() => openVacancyForm()}><Plus size={16}/> Buat lowongan</button>}/>
    {vacancyFormOpen && <form className="owner-form-card" onSubmit={saveVacancy}><div className="owner-form-title"><div><span className="eyebrow">FORMULIR LOWONGAN</span><h2>{editingVacancy ? 'Ubah lowongan' : 'Buat peluang kerja'}</h2></div><button className="icon-button" type="button" aria-label="Tutup formulir" onClick={() => setVacancyFormOpen(false)}><X size={17}/></button></div><div className="owner-form-grid"><Field label="Judul pekerjaan"><input value={vacancyTitle} onChange={event => setVacancyTitle(event.target.value)} placeholder="Contoh: Tenaga pemulihan kebun" required/></Field><Field label="Perkebunan"><select value={selectedFarm} onChange={event => setSelectedFarm(event.target.value)}>{farms.map(farm => <option key={farm.name}>{farm.name}</option>)}</select></Field><Field label="Lokasi pekerjaan"><input value={vacancyPlace} onChange={event => setVacancyPlace(event.target.value)} placeholder="Kecamatan" required/></Field><Field label="Kebutuhan tenaga"><input value={vacancyNeed} onChange={event => setVacancyNeed(event.target.value)} placeholder="4 orang" required/></Field><Field label="Upah"><input value={vacancyPay} onChange={event => setVacancyPay(event.target.value)} placeholder="Rp100.000 / hari" required/></Field><Field label="Jenis kerja"><select value={vacancyType} onChange={event => setVacancyType(event.target.value)}><option>Harian</option><option>Musiman</option><option>Kontrak</option></select></Field></div><div className="owner-form-actions"><span className="form-helper">Lowongan baru akan langsung terbit dalam prototipe.</span><button className="button button-primary" type="submit"><Save size={15}/> {editingVacancy ? 'Simpan perubahan' : 'Terbitkan lowongan'}</button></div></form>}
    <div className="owner-table-head"><span>{vacancies.filter(item => item.active).length} lowongan aktif · {vacancies.reduce((count, item) => count + item.applicants, 0)} pelamar</span><span>Kelola status publikasi dan kebutuhan tenaga</span></div><StaggerGroup className="owner-vacancy-list">{vacancies.map(vacancy => <motion.article variants={staggerItemVariants} className="owner-vacancy-card" key={vacancy.title}><div className="vacancy-symbol"><BriefcaseBusiness size={19}/></div><div className="vacancy-main"><div className="vacancy-labels"><span className={vacancy.active ? 'vacancy-status is-active' : 'vacancy-status'}>{vacancy.active ? 'Aktif' : 'Ditutup'}</span><span>{vacancy.type}</span></div><h3>{vacancy.title}</h3><p>{vacancy.farm} · {vacancy.place}, Manggarai Timur</p></div><div className="vacancy-need"><b>{vacancy.need}</b><small>{vacancy.applicants} pelamar</small></div><div className="vacancy-actions"><button className="button button-outline small-button" onClick={() => openVacancyForm(vacancy)}>Ubah</button><button className={vacancy.active ? 'button button-quiet small-button' : 'button button-primary small-button'} onClick={() => { setVacancies(current => current.map(item => item.title === vacancy.title ? { ...item, active: !item.active } : item)); setNotice(vacancy.active ? 'Lowongan ditutup (simulasi).' : 'Lowongan diterbitkan kembali (simulasi).') }}>{vacancy.active ? 'Tutup' : 'Terbitkan'}</button></div></motion.article>)}</StaggerGroup>
  </section>

  if (section === 'supply') return <section className="owner-workspace"><OwnerPageTitle eyebrow="INFORMASI PASOKAN" title="Pasokan kopi" description="Bagikan informasi ketersediaan kopi agar pembeli dan mitra dapat memahami potensi hasil kebun."/><form className="owner-supply-form" onSubmit={event => { event.preventDefault(); setSupply(current => [{ name: supplyName.trim(), quantity: supplyQuantity.trim(), updated: '21 Nov 2026' }, ...current]); setSupplyName(''); setSupplyQuantity(''); setNotice('Informasi pasokan diperbarui (simulasi).') }}><Field label="Jenis produk"><input value={supplyName} onChange={event => setSupplyName(event.target.value)} placeholder="Contoh: Kopi arabika gelondong" required/></Field><Field label="Jumlah tersedia"><input value={supplyQuantity} onChange={event => setSupplyQuantity(event.target.value)} placeholder="Contoh: 80 kg" required/></Field><button className="button button-primary" type="submit"><Plus size={15}/> Tambah pasokan</button></form><div className="owner-supply-grid">{supply.map(item => <article className="owner-supply-card" key={item.name}><div className="analysis-icon"><Sprout size={19}/></div><span className="vacancy-status is-active">Tersedia</span><h3>{item.name}</h3><b>{item.quantity}</b><small>Diperbarui {item.updated} · Informasi simulasi</small></article>)}</div></section>

  if (section === 'analysis') return <section className="owner-workspace"><OwnerPageTitle eyebrow="KOPIPULIH INTELLIGENCE" title="Analisis AI kebun" description="Rangkuman kondisi dan rekomendasi awal berdasarkan data laporan kebun."/><div className="owner-analysis-grid"><section className="owner-form-card owner-analysis-select"><span className="eyebrow">PILIH PERKEBUNAN</span><h2>Mulai dari laporan yang tersedia</h2><Field label="Perkebunan"><select value={analysisFarm} onChange={event => { setAnalysisFarm(event.target.value); setAnalysisReady(false) }}>{farms.map(farm => <option key={farm.name}>{farm.name}</option>)}</select></Field><div className="analysis-source"><FileText size={17}/><div><b>{currentAnalysisReport?.stage ?? currentAnalysisFarm?.status ?? 'Belum ada profil kebun'}</b><small>{currentAnalysisReport ? `Laporan ${currentAnalysisReport.date} · ${currentAnalysisReport.condition}` : currentAnalysisFarm?.summary ?? 'Tambahkan laporan pemulihan untuk konteks yang lebih lengkap.'}</small></div></div><button className="button button-primary" disabled={analysisLoading} onClick={runAnalysis}>{analysisLoading ? 'Menganalisis…' : analysisReady ? 'Analisis ulang' : 'Jalankan analisis'} <ArrowRight size={15}/></button></section><section className="owner-analysis-result"><div className="analysis-result-heading"><div className="analysis-icon"><Flower2 size={20}/></div><div><span className="eyebrow">HASIL AI · SIMULASI</span><h2>{analysisReady ? 'Ringkasan kondisi kebun' : 'Rekomendasi awal'}</h2></div><span className="owner-result-date">{currentAnalysisReport ? `Laporan ${currentAnalysisReport.date}` : 'DATA SIMULASI'}</span></div>{analysisLoading ? <div className="owner-analysis-loading" role="status"><div className="owner-analysis-spinner"/><b>Menyusun rekomendasi awal</b><p>Meninjau laporan untuk {analysisFarm} menggunakan data simulasi lokal.</p></div> : !analysisReady ? <div className="owner-analysis-empty"><Flower2 size={25}/><p>Pilih kebun dan jalankan analisis untuk meninjau kondisi, kelengkapan data, serta langkah berikutnya.</p><span>Analisis AI — Rekomendasi awal berdasarkan data laporan</span></div> : <><div className="owner-analysis-label"><Check size={15}/> Analisis AI — Rekomendasi awal berdasarkan data laporan</div><p className="owner-analysis-summary">{currentAnalysisReport ? `${currentAnalysisReport.condition}${currentAnalysisReport.damage ? ` Kendala tercatat: ${currentAnalysisReport.damage}` : ''}` : `${currentAnalysisFarm?.summary ?? 'Data kondisi belum lengkap.'} Tambahkan laporan lapangan untuk menghasilkan rangkuman yang lebih relevan.`}</p><div className="owner-completeness"><div><span>Kelengkapan data laporan</span><b>{completeness}%</b></div><div className="progress-track"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: completeness / 100 }} transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }} style={{ width: '100%', transformOrigin: 'left' }}/></div><small className="owner-completeness-note">{completenessChecks.filter(item => !item.complete).map(item => item.label).join(' · ')} belum tersedia</small></div><h3>Langkah yang disarankan</h3>{analysisRecommendations.map((recommendation, index) => <motion.div className="owner-recommendation" key={recommendation.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: index * 0.07 }}><span>{String(index + 1).padStart(2, '0')}</span><div><b>{recommendation.title}</b><small>{recommendation.text}</small></div></motion.div>)}<div className="owner-ai-disclaimer">Rekomendasi bersifat awal dan ilustratif. Bukan diagnosis agronomi atau penilaian resmi.</div></>}</section></div></section>

  return <section className="owner-workspace"><OwnerPageTitle eyebrow="RINGKASAN PEMILIK" title="Selamat pagi, Maria" description="Mari lihat perkembangan kebun hari ini."/><StaggerGroup className="overview-cards owner-metrics"><OwnerMetric icon={<Sprout size={17}/>} number={String(farms.length).padStart(2, '0')} label="Kebun dikelola"/><OwnerMetric icon={<TrendingUp size={17}/>} number="64%" label="Pemulihan terakhir"/><OwnerMetric icon={<BriefcaseBusiness size={17}/>} number={String(vacancies.filter(item => item.active).length).padStart(2, '0')} label="Lowongan aktif"/><OwnerMetric icon={<Users size={17}/>} number={String(vacancies.reduce((total, item) => total + item.applicants, 0)).padStart(2, '0')} label="Total pelamar"/></StaggerGroup><div className="owner-quick-grid"><button onClick={() => setSection('farms')}><span><Sprout size={19}/></span><b>Kelola perkebunan</b><small>{farms.length} kebun terdaftar</small><ArrowRight size={16}/></button><button onClick={() => setSection('reports')}><span><FileText size={19}/></span><b>Buat laporan pemulihan</b><small>Catat perkembangan terbaru</small><ArrowRight size={16}/></button><button onClick={() => setSection('jobs')}><span><BriefcaseBusiness size={19}/></span><b>Kelola peluang kerja</b><small>{vacancies.filter(item => item.active).length} lowongan aktif</small><ArrowRight size={16}/></button><button onClick={() => setSection('analysis')}><span><Flower2 size={19}/></span><b>Buka Analisis AI</b><small>Rekomendasi awal · simulasi</small><ArrowRight size={16}/></button></div><div className="owner-overview-columns"><section className="dash-panel"><div className="panel-heading"><div><h2>Status perkebunan</h2><p>Pantau kondisi pemulihan yang dilaporkan.</p></div><button className="text-link" onClick={() => setSection('farms')}>Semua kebun <ArrowRight size={14}/></button></div>{farms.slice(0, 4).map(farm => <button className="owner-overview-farm" key={farm.name} onClick={() => setSection('farms')}><span className="owner-overview-farm-image" style={{ backgroundImage: `url(${farm.image})` }}/><span className="owner-overview-farm-copy"><b>{farm.name}</b><small><MapPin size={12}/>{farm.place}</small></span><StatusPill status={farm.status}/><ChevronRight size={16}/></button>)}</section><section className="owner-insight-panel"><span className="eyebrow">TINJAUAN PEMULIHAN</span><div className="owner-insight-number">64<span>%</span></div><p>Progres laporan terakhir menunjukkan sejumlah tindak lanjut masih perlu dicatat.</p><div className="progress-track"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 0.64 }} transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }} style={{ width: '100%', transformOrigin: 'left' }}/></div><button className="button button-outline" onClick={() => setSection('reports')}>Perbarui laporan <ArrowRight size={14}/></button></section></div><section className="dash-panel owner-activity-panel"><div className="panel-heading"><div><h2>Aktivitas terbaru</h2><p>Perubahan terakhir di ruang kerja simulasi Anda.</p></div><span className="owner-count">{reports.length + vacancies.length} aktivitas</span></div>{reports.slice(0, 2).map((report, index) => <div className="activity-row" key={`${report.farm}-${report.date}-${index}`}><span className="activity-dot green"/><div><b>Laporan pemulihan diperbarui</b><small>{report.farm} · {report.date}</small></div><span className="activity-tag">LAPORAN</span></div>)}{vacancies.slice(0, 2).map(vacancy => <div className="activity-row" key={vacancy.title}><span className="activity-dot tan"/><div><b>{vacancy.active ? 'Lowongan aktif' : 'Lowongan ditutup'} · {vacancy.title}</b><small>{vacancy.farm} · {vacancy.applicants} pelamar</small></div><span className="activity-tag">PELUANG KERJA</span></div>)}</section></section>
}

function OwnerMetric({ icon, number, label }: { icon: React.ReactNode; number: string; label: string }) { return <motion.article variants={staggerItemVariants} className="stat-card"><div className="stat-card-top"><span>{icon}</span><TrendingUp size={14}/></div><b>{number}</b><strong>{label}</strong><small>Ringkasan simulasi akun</small></motion.article> }
function OwnerPageTitle({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) { return <Reveal className="owner-title-reveal"><div className="owner-page-title"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</div></Reveal> }
function Field({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) { return <label className={wide ? 'owner-field owner-field-wide' : 'owner-field'}><span>{label}</span>{children}</label> }
function StatusPill({ status }: { status: string }) { return <span className={`owner-status owner-status-${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span> }
