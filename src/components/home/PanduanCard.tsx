import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

export interface GuideStep {
  id: string
  emoji: string
  title: string
  desc: string
}

export const GUIDE_STEPS: GuideStep[] = [
  {
    id: 'beranda',
    emoji: '🏠',
    title: 'Beranda',
    desc: 'Halaman utama. Semua info awal dan jalan pintas ke menu lain ada di sini.',
  },
  {
    id: 'materi',
    emoji: '📚',
    title: 'Materi',
    desc: 'Tempat belajar materi karbon. Dijelasin dengan bahasa yang gampang dan ada gambarnya.',
  },
  {
    id: 'molekul',
    emoji: '🧬',
    title: 'Molecule Explorer',
    desc: 'Lihat bentuk molekul karbon dalam 3D. Bisa diputar dan di-zoom.',
  },
  {
    id: 'lab',
    emoji: '🧪',
    title: 'Carbon Lab',
    desc: 'Coba percobaan karbon secara virtual, aman dan bisa diulang.',
  },
  {
    id: 'latihan',
    emoji: '✏️',
    title: 'Latihan Soal',
    desc: 'Uji pemahaman kamu lewat soal, hasilnya langsung keluar.',
  },
  {
    id: 'riwayat',
    emoji: '📊',
    title: 'Riwayat Kuis',
    desc: 'Lihat semua hasil kuis kamu sebelumnya di sini.',
  },
  {
    id: 'tentang',
    emoji: 'ℹ️',
    title: 'Tentang',
    desc: 'Kenalan sama Carbonova, siapa yang buat dan tujuannya apa.',
  },
  {
    id: 'panduan',
    emoji: '❓',
    title: 'Panduan',
    desc: 'Ini panduan yang sedang kamu baca. Buka lagi kapan pun kalau bingung.',
  },
]

export interface PanduanCardProps {
  isOpen: boolean
  stepIndex: number
  instanceKey: number
  onNext: () => void
  onPrev: () => void
  onSkip: () => void
}

interface FloatingPos {
  isDesktop: boolean
  top: number
  left: number
  arrowTop: number
}

export default function PanduanCard({
  isOpen,
  stepIndex,
  instanceKey,
  onNext,
  onPrev,
  onSkip,
}: PanduanCardProps) {
  const [pos, setPos] = useState<FloatingPos>({
    isDesktop: false,
    top: 80,
    left: 16,
    arrowTop: 24,
  })

  const step = GUIDE_STEPS[stepIndex] || GUIDE_STEPS[0]
  const isFirst = stepIndex === 0
  const isLast = stepIndex === GUIDE_STEPS.length - 1

  useEffect(() => {
    if (!isOpen) return

    const updatePosition = () => {
      const isDesktop = window.innerWidth >= 1024
      if (!isDesktop) {
        setPos({ isDesktop: false, top: 0, left: 16, arrowTop: 24 })
        return
      }

      const targets = document.querySelectorAll<HTMLElement>(`[data-guide="${step.id}"]`)
      let activeTarget: HTMLElement | null = null
      targets.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.width > 0 && r.height > 0) {
          activeTarget = el
        }
      })

      if (activeTarget) {
        const rect = (activeTarget as HTMLElement).getBoundingClientRect()
        const cardHeight = 200
        const clampedTop = Math.max(16, Math.min(rect.top - 10, window.innerHeight - cardHeight - 16))
        const arrowTop = Math.max(18, Math.min(rect.top + rect.height / 2 - clampedTop - 6, cardHeight - 28))
        setPos({
          isDesktop: true,
          top: clampedTop,
          left: rect.right + 14,
          arrowTop,
        })
      } else {
        setPos({ isDesktop: true, top: 100, left: 316, arrowTop: 24 })
      }
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [isOpen, step.id])

  if (!isOpen) return null
  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      style={
        pos.isDesktop
          ? { top: `${pos.top}px`, left: `${pos.left}px`, zIndex: 99999 }
          : {
              position: 'fixed',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 99999,
            }
      }
      onClick={(e) => {
        if (!pos.isDesktop && e.target === e.currentTarget) onSkip()
      }}
      className={
        pos.isDesktop
          ? 'fixed w-[295px] transition-all duration-200'
          : 'fixed inset-0 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs'
      }
      role="dialog"
      aria-modal={!pos.isDesktop}
      aria-label={`Panduan ${step.title}`}
    >
      {/* Panah menunjuk ke ikon di sidebar (Desktop) */}
      {pos.isDesktop && (
        <div
          style={{ top: `${pos.arrowTop}px` }}
          className="absolute -left-2 w-3.5 h-3.5 rotate-45 bg-[#101C3A] border-l-2 border-b-2 border-emerald-400/75 z-0"
          aria-hidden="true"
        />
      )}

      {/* Kartu Kecil Step-by-Step — key berubah setiap step agar shimmer 1.5s selalu jalan */}
      <div
        key={`${instanceKey}-${stepIndex}`}
        className={`relative overflow-hidden rounded-2xl bg-[#101C3A] border-2 border-emerald-400/75 p-4 text-white shadow-2xl space-y-3 ${
          pos.isDesktop ? '' : 'w-full max-w-sm max-h-[85vh] overflow-y-auto p-5'
        }`}
      >
        {/* Efek Shimmer Halus (1.5 detik, cahaya putih transparan kiri -> kanan) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl z-20"
          aria-hidden="true"
        >
          <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer-once" />
        </div>

        {/* Baris Atas: Penanda Urutan ("1 dari 8") + Tombol Tutup X */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold">
            {stepIndex + 1} dari {GUIDE_STEPS.length}
          </span>
          <button
            type="button"
            onClick={onSkip}
            className="p-2 lg:p-1 -mr-1 lg:mr-0 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Tutup panduan"
          >
            <X className="w-5 h-5 lg:w-4 lg:h-4" />
          </button>
        </div>

        {/* Judul Utama (Nama Ikonnya Sendiri) + Penjelasan 1 Kalimat */}
        <div className="relative z-10 space-y-1.5">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2 leading-tight">
            <span aria-hidden="true">{step.emoji}</span>
            <span>{step.title}</span>
          </h3>
          <p className="text-xs text-slate-200 leading-relaxed">{step.desc}</p>
        </div>

        {/* Tombol Navigasi: Lewati, Kembali, Lanjut */}
        <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onSkip}
            className="text-[11px] font-semibold text-slate-300 hover:text-white px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            Lewati
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={isFirst}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                isFirst
                  ? 'border-white/10 text-slate-500 cursor-not-allowed'
                  : 'border-white/20 text-white hover:bg-white/10 cursor-pointer'
              }`}
            >
              Kembali
            </button>

            <button
              type="button"
              onClick={isLast ? onSkip : onNext}
              className="relative overflow-hidden px-3.5 py-1.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#0b152c] text-xs font-extrabold shadow-md transition-colors cursor-pointer"
            >
              <span
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
                aria-hidden="true"
              >
                <span className="block h-full w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer-soft" />
              </span>
              <span className="relative z-10">{isLast ? 'Selesai' : 'Lanjut'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
