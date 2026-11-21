'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Flower2, Send, ShieldCheck, Sparkles, X } from 'lucide-react'
import type { Farm, RecoveryReport } from '@/components/owner-dashboard'
import type { WorkerJob } from '@/components/worker-dashboard'

export type AssistantRole = 'Pemilik Kebun' | 'Pencari Kerja' | 'Pengunjung'
export type AssistantContext = { role: AssistantRole; page: string; query: string; location: string; farm: string }
export type AssistantMessage = { id: string; role: 'assistant' | 'user'; content: string; source?: string }
type Knowledge = { jobs: WorkerJob[]; farms: Farm[]; reports: RecoveryReport[] }
type ConversationProps = { context: AssistantContext; messages: AssistantMessage[]; onSend: (text: string) => void; isTyping?: boolean; compact?: boolean }

export function createAssistantReply(prompt: string, context: AssistantContext, knowledge: Knowledge): AssistantMessage {
  const normalized = prompt.toLowerCase()
  const askedForJobs = /kerja|lowongan|pekerjaan|lamar|gaji|upah|posisi/.test(normalized)
  const askedForReport = /laporan|pemulihan|drainase|kebun|kondisi|tanaman/.test(normalized)
  let content: string
  let source: string

  if (askedForJobs) {
    const preference = `${normalized} ${context.location} ${context.query}`.toLowerCase()
    const match = knowledge.jobs.find(job => preference.includes(job.place.toLowerCase()) || preference.includes(job.title.toLowerCase())) ?? knowledge.jobs[0]
    content = match ? `Ada ${knowledge.jobs.length} lowongan simulasi yang sedang tersedia. Salah satu yang mungkin cocok: ${match.title} di ${match.farm}, ${match.place}. Kebutuhan ${match.need}, dengan upah tercantum ${match.pay}. Periksa detail dan konfirmasikan langsung kepada pemilik kebun sebelum berangkat.` : 'Belum ada lowongan yang cocok di data contoh saat ini. Coba ubah lokasi atau jenis pekerjaan di halaman Peluang Kerja.'
    source = 'Katalog lowongan simulasi'
  } else if (askedForReport) {
    const report = knowledge.reports.find(item => item.farm === context.farm) ?? knowledge.reports[0]
    const farm = knowledge.farms.find(item => item.name === context.farm) ?? knowledge.farms[0]
    if (report) {
      content = `${report.farm}: laporan simulasi terbaru mencatat tahap “${report.stage}”. Kondisi: ${report.condition}${report.damage ? ` Kendala yang dicatat: ${report.damage}` : ''}${report.needs ? ` Kebutuhan yang dilaporkan: ${report.needs}.` : ''} Ini rangkuman laporan, bukan verifikasi lapangan.`
      source = 'Laporan pemulihan simulasi'
    } else if (farm) {
      content = `${farm.name} di ${farm.place} berstatus “${farm.status}” pada data contoh. ${farm.summary} Data ini belum diverifikasi di lapangan.`
      source = 'Profil kebun simulasi'
    } else {
      content = 'Untuk memahami pemulihan, mulai dengan mencatat kondisi tanaman, kendala yang terlihat, tahap pekerjaan, dan kebutuhan dukungan. Data contoh di KopiPulih bersifat simulasi.'
      source = 'Panduan prototipe'
    }
  } else if (/profil|pengalaman|keterampilan|skill/.test(normalized) && context.role === 'Pencari Kerja') {
    content = 'Coba tuliskan keterampilan yang pernah dipraktikkan, seperti pemeliharaan tanaman, pemetikan, pembibitan, atau sortasi kopi. Tambahkan lokasi kerja yang kamu minati agar rekomendasi lowongan lebih terarah.'
    source = 'Panduan profil pekerja'
  } else {
    content = context.role === 'Pemilik Kebun'
      ? 'Langkah awal yang bisa dipertimbangkan adalah memperbarui laporan kondisi kebun, menandai kendala yang perlu ditinjau, lalu mencocokkan kebutuhan tenaga dengan tahap pemulihan. Saran ini ilustratif dan bukan diagnosis agronomi.'
      : 'KopiPulih menghubungkan informasi kebun, pemulihan, dan peluang kerja. Kamu bisa menelusuri kebun atau lowongan simulasi, lalu mengonfirmasi informasi penting langsung kepada pihak terkait.'
    source = 'Informasi KopiPulih simulasi'
  }

  return { id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, role: 'assistant', content, source }
}

export function getSuggestedPrompts(context: AssistantContext) {
  if (context.role === 'Pemilik Kebun') return ['Rangkum laporan pemulihan kebun saya', `Langkah apa untuk ${context.farm || 'kebun'}?`, 'Bantu tentukan kebutuhan tenaga kerja']
  if (context.role === 'Pencari Kerja') return [`Carikan pekerjaan di sekitar ${context.location || 'saya'}`, 'Apa persyaratan kerja pemetik kopi?', 'Bagaimana melengkapi profil pekerja?']
  if (context.page === 'Peluang kerja') return ['Lowongan apa yang tersedia?', 'Apa tugas tenaga pemulihan kebun?', 'Bagaimana cara melamar pekerjaan?']
  if (context.page === 'Perkebunan') return ['Bagaimana perkembangan pemulihan kebun kopi?', 'Apa arti status pemulihan kebun?', 'Kebutuhan kebun mana yang sedang terbuka?']
  return ['Bagaimana perkembangan pemulihan kebun kopi?', 'Carikan pekerjaan di sekitar saya', 'Apa yang dibutuhkan untuk memulihkan kebun?']
}

export function AssistantPage({ context, messages, onSend, isTyping }: ConversationProps) {
  return <main className="chat-page ai-page"><motion.header className="ai-page-heading" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32 }}><div className="ai-avatar"><Flower2 size={22}/></div><div><span className="eyebrow">ASISTEN KOPIPULIH</span><h1>Teman mencari informasi.</h1><p>{context.role} · konteks: {context.page}</p></div><div className="ai-page-badge"><Sparkles size={15}/> MODE SIMULASI</div></motion.header><AssistantConversation context={context} messages={messages} onSend={onSend} isTyping={isTyping}/></main>
}

export function AssistantFloatingPanel({ context, messages, onSend, onClose, onOpenPage, isTyping }: ConversationProps & { onClose: () => void; onOpenPage: () => void }) {
  const shouldReduceMotion = useReducedMotion()
  return <motion.section id="kopipulih-floating-ai" className="ai-floating-panel" role="dialog" aria-label="Asisten KopiPulih" aria-modal="false" initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98, y: shouldReduceMotion ? 0 : 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98, y: shouldReduceMotion ? 0 : 6 }} transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}><header className="ai-floating-header"><div className="ai-avatar"><Flower2 size={18}/></div><div><b>Asisten KopiPulih</b><span>{context.role} · simulasi</span></div><button className="ai-expand" onClick={onOpenPage} aria-label="Buka halaman Asisten AI"><ArrowUpRight size={16}/></button><button className="ai-close" onClick={onClose} aria-label="Tutup Asisten AI"><X size={17}/></button></header><AssistantConversation compact context={context} messages={messages} onSend={onSend} isTyping={isTyping}/></motion.section>
}

function AssistantConversation({ context, messages, onSend, isTyping = false, compact = false }: ConversationProps) {
  const [input, setInput] = useState('')
  const transcriptRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const prompts = getSuggestedPrompts(context)
  useEffect(() => { const transcript = transcriptRef.current; if (transcript) transcript.scrollTop = transcript.scrollHeight }, [messages, isTyping])
  const sendText = (text: string) => { if (!text.trim()) return; onSend(text.trim()); setInput('') }
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); sendText(input) }

  return <div className={compact ? 'ai-conversation ai-conversation-compact' : 'ai-conversation'}>
    <div className="ai-data-context"><ShieldCheck size={14}/><span>Menjawab berdasarkan <b>{context.page}</b>{context.query ? ` · “${context.query}”` : ''}</span></div>
    <div className="ai-transcript" ref={transcriptRef} aria-live="polite">
      <motion.div className="ai-welcome" initial={shouldReduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: shouldReduceMotion ? 0 : 0.28 }}><div className="ai-message-mark"><Flower2 size={15}/></div><div className="ai-message-content"><p>Halo! Saya teman informasi KopiPulih. Saya bisa bantu menelusuri kebun, laporan, atau peluang kerja dari contoh data lokal.</p><small>Respons ilustratif · tidak terhubung ke AI/API sungguhan</small></div></motion.div>
      {messages.map((message, index) => <motion.div className={`ai-message-row ${message.role === 'user' ? 'ai-user-row' : ''}`} key={message.id} initial={shouldReduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: shouldReduceMotion ? 0 : 0.24, delay: shouldReduceMotion ? 0 : Math.min(index * 0.035, 0.14) }}>{message.role === 'assistant' && <div className="ai-message-mark"><Flower2 size={14}/></div>}<div className={message.role === 'user' ? 'ai-bubble ai-user-bubble' : 'ai-bubble ai-assistant-bubble'}><p>{message.content}</p>{message.source && <span className="ai-source">Sumber: {message.source}</span>}</div></motion.div>)}
      {isTyping && <motion.div className="ai-message-row ai-typing" role="status" aria-label="Asisten sedang menyiapkan jawaban" initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}><div className="ai-message-mark"><Flower2 size={14}/></div><div className="ai-bubble ai-assistant-bubble"><p>Menyiapkan jawaban simulasi</p><span className="ai-typing-dots"><i/><i/><i/></span></div></motion.div>}
    </div>
    {messages.length === 0 && <div className="ai-suggestions"><span>Saran pertanyaan</span>{prompts.map(prompt => <button type="button" disabled={isTyping} key={prompt} onClick={() => sendText(prompt)}>{prompt}<ArrowRight size={13}/></button>)}</div>}
    <form className="ai-composer" onSubmit={submit}><input disabled={isTyping} value={input} onChange={event => setInput(event.target.value)} placeholder={compact ? 'Tulis pertanyaan…' : 'Tulis pertanyaanmu di sini…'} aria-label="Tulis pertanyaan untuk Asisten KopiPulih"/><button type="submit" disabled={!input.trim() || isTyping} aria-label="Kirim pertanyaan"><Send size={16}/></button></form>
    <p className="ai-simulation-note">Informasi prototipe bersifat simulasi, bukan data resmi.</p>
  </div>
}
