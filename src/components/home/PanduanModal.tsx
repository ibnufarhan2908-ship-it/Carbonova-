import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { X, ArrowRight, LogIn } from 'lucide-react'

export interface PanduanModalProps {
  isOpen: boolean
  onClose: (dontShowAgain?: boolean) => void
}

const GUIDE_CARDS = [
  {
    step: 'Langkah 1',
    emoji: '🌱',
    title: 'Kenalan Carbonova',
    description:
      'Platform belajar kimia senyawa karbon SMA/MA yang interaktif—paham konsep tanpa sekadar menghafal rumus.',
    cardBg: 'bg-amber-50/90 border-amber-200/90',
    badgeBg: 'bg-amber-200/70 text-amber-900',
    emojiBg: 'bg-amber-100 border-amber-200',
    titleColor: 'text-amber-950',
  },
  {
    step: 'Langkah 2',
    emoji: '📚',
    title: 'Cara Buka Materi',
    description:
      'Buka menu Materi: Modul 1 & 2 gratis untuk semua! Untuk membuka Modul 3–6 dan menyimpan progres, cukup login dulu.',
    cardBg: 'bg-pink-50/90 border-pink-200/90',
    badgeBg: 'bg-pink-200/70 text-pink-900',
    emojiBg: 'bg-pink-100 border-pink-200',
    titleColor: 'text-pink-950',
  },
  {
    step: 'Langkah 3',
    emoji: '🧪',
    title: 'Cara Main Carbon Lab',
    description:
      'Login akunmu lalu masuk ke Carbon Lab. Rakit molekul 3D dan uji reaksi pembakaran atau ketidakjenuhan secara langsung.',
    cardBg: 'bg-sky-50/90 border-sky-200/90',
    badgeBg: 'bg-sky-200/70 text-sky-900',
    emojiBg: 'bg-sky-100 border-sky-200',
    titleColor: 'text-sky-950',
  },
  {
    step: 'Langkah 4',
    emoji: '🎯',
    title: 'Cara Kerjakan Kuis',
    description:
      'Masuk ke Latihan Soal, pilih topik, kerjakan soal pilihan ganda, lalu lihat nilai, pembahasan, dan Riwayat Kuis.',
    cardBg: 'bg-emerald-50/90 border-emerald-200/90',
    badgeBg: 'bg-emerald-200/70 text-emerald-900',
    emojiBg: 'bg-emerald-100 border-emerald-200',
    titleColor: 'text-emerald-950',
  },
]

export default function PanduanModal({ isOpen, onClose }: PanduanModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const prevFocus = useRef<HTMLElement | null>(null)
  const [dontShowAgain, setDontShowAgain] = useState(true)

  useEffect(() => {
    if (!isOpen) return

    prevFocus.current = document.activeElement as HTMLElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose(dontShowAgain)
        return
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault()
            last.focus()
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault()
            first.focus()
          }
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    setTimeout(() => modalRef.current?.querySelector<HTMLElement>('#btn-panduan-close')?.focus(), 50)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
      prevFocus.current?.focus()
    }
  }, [isOpen, onClose])

  if (!isOpen) return null
  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(dontShowAgain)
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="panduan-modal-title"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-2xl my-auto max-h-[92vh] overflow-y-auto rounded-[24px] bg-gradient-to-b from-white via-teal-50/30 to-emerald-50/40 p-5 sm:p-8 shadow-2xl border border-teal-100 text-left space-y-6 animate-in zoom-in-95 duration-200"
        tabIndex={-1}
      >
        {/* Tombol tutup */}
        <button
          id="btn-panduan-close"
          type="button"
          onClick={() => onClose(dontShowAgain)}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-white/80 transition-colors cursor-pointer"
          aria-label="Tutup panduan"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Playful */}
        <div className="space-y-3 pr-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 border border-teal-200/80 text-teal-900 text-xs font-extrabold shadow-2xs">
            <span className="text-base leading-none" aria-hidden="true">
              🧪⚗️🌱
            </span>
            <span>Panduan Seru Carbonova</span>
          </div>
          <h2
            id="panduan-modal-title"
            className="text-2xl sm:text-3xl font-extrabold text-[#101C3A] tracking-tight leading-tight"
          >
            Cara Pakai Carbonova 🧪⚗️🌱
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
            Ikuti 4 langkah singkat ini untuk menjelajahi materi, bereksperimen di lab virtual, dan menguji pemahamanmu!
          </p>
        </div>

        {/* Kartu-kartu Langkah Warna-warni */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {GUIDE_CARDS.map((card) => (
            <div
              key={card.title}
              className={`rounded-[20px] border ${card.cardBg} p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col gap-3`}
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className={`w-12 h-12 rounded-2xl border ${card.emojiBg} flex items-center justify-center text-2xl shadow-2xs shrink-0`}
                  aria-hidden="true"
                >
                  {card.emoji}
                </div>
                <span
                  className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${card.badgeBg}`}
                >
                  {card.step}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className={`text-base font-extrabold ${card.titleColor} leading-snug`}>
                  {card.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-teal-100/80 space-y-3">
          <label className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-600 font-semibold cursor-pointer select-none">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
            />
            <span>Jangan tampilkan lagi</span>
          </label>

          <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
            <Link
              to="/login"
              onClick={() => onClose(dontShowAgain)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-[#1DAA9A]" />
              <span>Login / Daftar</span>
            </Link>

            <button
              type="button"
              onClick={() => onClose(dontShowAgain)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs sm:text-sm font-extrabold shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <span>Mengerti, Mulai Belajar!</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
