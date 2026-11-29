import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Atom,
  BookOpen,
  Compass,
  FlaskConical,
  GraduationCap,
  History,
  Info,
  HelpCircle,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  LogIn,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import LoginRequiredModal from '../auth/LoginRequiredModal'
import WelcomeModal from '../home/WelcomeModal'
import PanduanCard, { GUIDE_STEPS } from '../home/PanduanCard'

const PANDUAN_SEEN_KEY = 'carbonova_sudah_lihat_panduan'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(false)
  const [isPanduanOpen, setIsPanduanOpen] = useState(false)
  const [guideStep, setGuideStep] = useState(0)
  const [panduanKey, setPanduanKey] = useState(0)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  // Tampilkan Panduan step-by-step otomatis HANYA sekali untuk pengguna baru
  useEffect(() => {
    try {
      const sudahLihat = localStorage.getItem(PANDUAN_SEEN_KEY)
      if (sudahLihat !== 'true') {
        setMobileMenuOpen(false)
        setGuideStep(0)
        setPanduanKey((k) => k + 1)
        setIsPanduanOpen(true)
      }
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
  }, [])

  // Listener untuk membuka kembali Panduan dari tombol "Lihat Panduan Lagi" di Beranda
  useEffect(() => {
    const handleOpenPanduan = () => {
      if (window.innerWidth < 1024) {
        setMobileMenuOpen(true)
      }
      setGuideStep(0)
      setPanduanKey((k) => k + 1)
      setIsPanduanOpen(true)
    }
    window.addEventListener('carbonova:open_panduan', handleOpenPanduan)
    return () => window.removeEventListener('carbonova:open_panduan', handleOpenPanduan)
  }, [])

  // Listener opsional untuk membuka WelcomeModal via event
  useEffect(() => {
    const handleOpen = () => setIsWelcomeModalOpen(true)
    window.addEventListener('carbonova:open_welcome', handleOpen)
    return () => window.removeEventListener('carbonova:open_welcome', handleOpen)
  }, [])

  // Tutup sidebar mobile saat berpindah halaman
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  // Kunci scroll body saat drawer mobile terbuka di HP
  useEffect(() => {
    if (!mobileMenuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [mobileMenuOpen])

  const handleClosePanduan = () => {
    try {
      localStorage.setItem(PANDUAN_SEEN_KEY, 'true')
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
    setIsPanduanOpen(false)
  }

  const handleCloseWelcomeModal = () => {
    localStorage.setItem('carbonova_welcome_seen', 'true')
    setIsWelcomeModalOpen(false)
    window.dispatchEvent(new Event('carbonova:welcome_closed'))
  }

  const isActive = (path: string) => {
    if (path === '/beranda') {
      return location.pathname === '/beranda' || location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  const handleLogout = () => {
    logout()
    setMobileMenuOpen(false)
    navigate('/login', { replace: true })
  }

  const handleNavLinkClick = (e: React.MouseEvent, path: string) => {
    if (path === '/panduan') {
      e.preventDefault()
      if (window.innerWidth < 1024) {
        setMobileMenuOpen(true)
      }
      setGuideStep(0)
      setPanduanKey((k) => k + 1)
      setIsPanduanOpen(true)
      return
    }
    setMobileMenuOpen(false)
  }

  const navLinks: {
    guideId: string
    name: string
    path: string
    icon: typeof Atom
    emoji: string
    iconBg: string
    iconColor: string
    activeIconBg: string
    activeIconColor: string
    dataTour?: string
  }[] = [
    {
      guideId: 'beranda',
      name: 'Beranda',
      path: '/beranda',
      icon: Atom,
      emoji: '🏠',
      iconBg: 'bg-emerald-400/20',
      iconColor: 'text-emerald-300',
      activeIconBg: 'bg-white/90',
      activeIconColor: 'text-[#101C3A]',
      dataTour: 'home',
    },
    {
      guideId: 'materi',
      name: 'Materi',
      path: '/materi',
      icon: BookOpen,
      emoji: '📚',
      iconBg: 'bg-sky-400/20',
      iconColor: 'text-sky-300',
      activeIconBg: 'bg-white/90',
      activeIconColor: 'text-sky-700',
      dataTour: 'materi',
    },
    {
      guideId: 'molekul',
      name: 'Molecule Explorer',
      path: '/molekul',
      icon: Compass,
      emoji: '🧬',
      iconBg: 'bg-pink-400/20',
      iconColor: 'text-pink-300',
      activeIconBg: 'bg-white/90',
      activeIconColor: 'text-pink-700',
      dataTour: 'molecule',
    },
    {
      guideId: 'lab',
      name: 'Carbon Lab',
      path: '/lab',
      icon: FlaskConical,
      emoji: '🧪',
      iconBg: 'bg-lime-400/20',
      iconColor: 'text-lime-300',
      activeIconBg: 'bg-white/90',
      activeIconColor: 'text-emerald-700',
      dataTour: 'carbonlab',
    },
    {
      guideId: 'latihan',
      name: 'Latihan Soal',
      path: '/latihan',
      icon: GraduationCap,
      emoji: '✏️',
      iconBg: 'bg-amber-400/20',
      iconColor: 'text-amber-300',
      activeIconBg: 'bg-white/90',
      activeIconColor: 'text-amber-700',
      dataTour: 'latihan',
    },
    {
      guideId: 'riwayat',
      name: 'Riwayat Kuis',
      path: '/riwayat',
      icon: History,
      emoji: '📊',
      iconBg: 'bg-violet-400/20',
      iconColor: 'text-violet-300',
      activeIconBg: 'bg-white/90',
      activeIconColor: 'text-violet-700',
    },
    {
      guideId: 'tentang',
      name: 'Tentang',
      path: '/tentang',
      icon: Info,
      emoji: 'ℹ️',
      iconBg: 'bg-cyan-400/20',
      iconColor: 'text-cyan-300',
      activeIconBg: 'bg-white/90',
      activeIconColor: 'text-cyan-700',
      dataTour: 'tentang',
    },
    {
      guideId: 'panduan',
      name: 'Panduan',
      path: '/panduan',
      icon: HelpCircle,
      emoji: '❓',
      iconBg: 'bg-emerald-400/20',
      iconColor: 'text-emerald-300',
      activeIconBg: 'bg-white/90',
      activeIconColor: 'text-emerald-700',
    },
  ]

  const dashboardPath = user?.role === 'teacher' ? '/guru/dashboard' : '/siswa/dashboard'
  const dashboardLabel = user?.role === 'teacher' ? 'Dashboard Guru' : 'Dashboard Siswa'

  const renderSidebarContent = (isMobile = false) => (
    <>
      <div className="space-y-4">
        {/* Header Sidebar */}
        <div className="flex items-center justify-between pb-3 border-b border-emerald-400/20">
          <Link
            to={isAuthenticated ? dashboardPath : '/'}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-400 to-teal-300 p-[2px] shadow-md">
              <div className="w-full h-full bg-[#101C3A] rounded-[10px] flex items-center justify-center">
                <Atom className="w-5 h-5 text-emerald-400 group-hover:rotate-45 transition-transform duration-500" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-extrabold tracking-tight text-white flex items-center gap-1.5 leading-tight">
                Carbonova
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
              </span>
              <span className="text-[10px] font-semibold text-emerald-300/90 uppercase tracking-wider">
                Kimia Karbon SMA
              </span>
            </div>
          </Link>

          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Tutup sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Profil User di Sidebar */}
        {isAuthenticated && user && (
          <div className="p-3 rounded-2xl bg-white/10 border border-emerald-400/25 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-emerald-400 text-[#101C3A] flex items-center justify-center font-extrabold text-xs shrink-0 shadow-xs">
                {user.name.substring(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{user.name}</p>
                <p className="text-[11px] text-emerald-300 font-semibold uppercase">
                  {user.role === 'teacher' ? 'Guru' : 'Siswa'}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-white bg-rose-500/80 hover:bg-rose-500 rounded-xl transition-colors shrink-0 cursor-pointer"
              title="Keluar dari sesi"
              aria-label="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Tombol Dashboard Role */}
        {isAuthenticated && (
          <Link
            to={dashboardPath}
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-bold transition-all shadow-sm ${
              location.pathname.startsWith(dashboardPath)
                ? 'bg-emerald-400 text-[#101C3A] shadow-md'
                : 'bg-white/10 hover:bg-white/15 text-white border border-emerald-400/25'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <LayoutDashboard
                className={`w-4 h-4 ${
                  location.pathname.startsWith(dashboardPath) ? 'text-[#101C3A]' : 'text-emerald-300'
                }`}
              />
              <span>{dashboardLabel}</span>
            </span>
            {location.pathname.startsWith(dashboardPath) && <span>✨</span>}
          </Link>
        )}

        {/* Daftar Menu Playful (Navy + Hijau Terang) */}
        <nav className="space-y-1.5" aria-label="Menu Utama">
          {navLinks.map((link) => {
            const active =
              isActive(link.path) || (link.path === '/panduan' && isPanduanOpen)
            const isGuideTarget =
              isPanduanOpen && GUIDE_STEPS[guideStep]?.id === link.guideId

            return (
              <Link
                key={link.path}
                to={link.path}
                data-tour={link.dataTour}
                data-guide={link.guideId}
                onClick={(e) => handleNavLinkClick(e, link.path)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-2xl text-sm transition-all ${
                  active
                    ? 'bg-emerald-400 text-[#0b152c] font-extrabold shadow-md'
                    : 'text-white/90 hover:bg-white/10 hover:text-white font-semibold'
                } ${isGuideTarget ? 'ring-2 ring-emerald-300 shadow-lg' : ''}`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      active ? link.activeIconBg : link.iconBg
                    }`}
                  >
                    <link.icon
                      className={`w-4 h-4 ${
                        active ? link.activeIconColor : link.iconColor
                      }`}
                    />
                  </span>
                  <span className="truncate">{link.name}</span>
                </span>
                <span className="text-sm leading-none shrink-0 ml-2" aria-hidden="true">
                  {link.emoji}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Footer Sidebar */}
      <div className="pt-4 mt-4 border-t border-emerald-400/20">
        {isAuthenticated ? (
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-white/10 hover:bg-rose-500 text-white text-xs font-bold border border-white/20 transition-all shadow-sm cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar dari Akun</span>
          </button>
        ) : (
          <Link
            to="/login"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-[#0b152c] text-sm font-extrabold shadow-md transition-all"
            aria-label="Login atau Daftar Akun"
          >
            <LogIn className="w-4 h-4 text-[#0b152c]" />
            <span>Login / Daftar</span>
          </Link>
        )}
      </div>
    </>
  )

  const bottomNavItems = [
    { name: 'Beranda', path: '/beranda', icon: Atom },
    { name: 'Materi', path: '/materi', icon: BookOpen },
    { name: 'Lab', path: '/lab', icon: FlaskConical },
    { name: 'Soal', path: '/latihan', icon: GraduationCap },
  ]

  return (
    <>
      {/* 1. SIDEBAR KIRI PERMANEN (Desktop lg+): Sembunyi total (display: none !important) di HP */}
      <aside
        className="carbonova-sidebar hidden lg:flex lg:flex-col lg:justify-between lg:w-76 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-gradient-to-b from-[#101C3A] via-[#132347] to-[#0e2636] text-white border-r border-emerald-400/20 shadow-xl p-5 overflow-y-auto z-40"
        aria-label="Sidebar Navigasi Utama"
      >
        {renderSidebarContent(false)}
      </aside>

      {/* 2. HEADER ATAS HP (Cuma Logo Carbonova + Tombol Hamburger) */}
      <header className="lg:hidden sticky top-0 z-40 w-full bg-white border-b border-slate-200/90 shadow-2xs">
        <div className="w-full px-4 h-14 flex items-center justify-between gap-3">
          <Link
            to={isAuthenticated ? dashboardPath : '/'}
            className="flex items-center gap-2.5 min-w-0 group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#101C3A] via-[#152a57] to-[#1DAA9A] p-[2px] shadow-2xs shrink-0">
              <div className="w-full h-full bg-[#101C3A] rounded-[6px] flex items-center justify-center">
                <Atom className="w-4 h-4 text-[#5DE0E6]" />
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-base font-extrabold tracking-tight text-[#101C3A] flex items-center gap-1 leading-none whitespace-nowrap">
                Carbonova
                <span className="w-1.5 h-1.5 rounded-full bg-[#1DAA9A] inline-block shrink-0"></span>
              </span>
              <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5 whitespace-nowrap">
                Kimia Karbon SMA
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-xl text-[#101C3A] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 shrink-0 cursor-pointer"
            aria-label="Buka menu navigasi"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* 3. BOTTOM NAVBAR HP (Seperti Instagram / TikTok: Beranda, Materi, Lab, Soal, Lainnya) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-[0_-2px_10px_rgba(16,28,58,0.06)]"
        aria-label="Navigasi Bawah HP"
      >
        <div className="grid grid-cols-5 h-16 max-w-md mx-auto">
          {bottomNavItems.map((item) => {
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
                  active ? 'text-[#1DAA9A] font-bold' : 'text-slate-500 hover:text-[#101C3A]'
                }`}
              >
                <item.icon className={`w-5 h-5 ${active ? 'text-[#1DAA9A]' : 'text-slate-400'}`} />
                <span className="truncate max-w-full px-1">{item.name}</span>
              </Link>
            )
          })}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              mobileMenuOpen ? 'text-[#1DAA9A] font-bold' : 'text-slate-500 hover:text-[#101C3A]'
            }`}
            aria-label="Menu lainnya"
          >
            <Menu className={`w-5 h-5 ${mobileMenuOpen ? 'text-[#1DAA9A]' : 'text-slate-400'}`} />
            <span>Lainnya</span>
          </button>
        </div>
      </nav>

      {/* 4. MENU FULLSCREEN PUTIH HP (display: none total saat tertutup) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <div
            style={{ display: mobileMenuOpen ? 'flex' : 'none' }}
            className="fixed inset-0 z-[9995] lg:hidden flex-col justify-between bg-white text-[#101C3A] p-5 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Menu Navigasi Lengkap"
          >
            <div className="space-y-5">
              {/* Header Menu Fullscreen + Tombol X Besar */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#101C3A] flex items-center justify-center">
                    <Atom className="w-5 h-5 text-[#5DE0E6]" />
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-[#101C3A] leading-tight">Carbonova</p>
                    <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                      Menu Navigasi
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-[#101C3A] transition-colors cursor-pointer"
                  aria-label="Tutup menu"
                >
                  <X className="w-7 h-7" />
                </button>
              </div>

              {/* Info User & Dashboard jika Login */}
              {isAuthenticated && user && (
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#101C3A] text-white flex items-center justify-center font-bold text-xs shrink-0">
                      {user.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#101C3A] truncate">{user.name}</p>
                      <p className="text-[11px] font-semibold text-teal-600 uppercase">
                        {user.role === 'teacher' ? 'Guru' : 'Siswa'}
                      </p>
                    </div>
                  </div>
                  <Link
                    to={dashboardPath}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold shrink-0"
                  >
                    {dashboardLabel}
                  </Link>
                </div>
              )}

              {/* Semua Daftar Menu */}
              <nav className="space-y-2" aria-label="Daftar Menu Lengkap">
                {navLinks.map((link) => {
                  const active = isActive(link.path)
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={(e) => handleNavLinkClick(e, link.path)}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm transition-colors ${
                        active
                          ? 'bg-emerald-50 text-[#101C3A] border border-emerald-200 font-extrabold'
                          : 'bg-slate-50/70 hover:bg-slate-100 text-slate-700 font-semibold'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-base leading-none" aria-hidden="true">
                          {link.emoji}
                        </span>
                        <span>{link.name}</span>
                      </span>
                      <link.icon
                        className={`w-4 h-4 ${active ? 'text-emerald-600' : 'text-slate-400'}`}
                      />
                    </Link>
                  )
                })}
              </nav>
            </div>

            {/* Footer Auth */}
            <div className="pt-4 mt-4 border-t border-slate-200">
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-bold border border-rose-200 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Keluar dari Akun</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#101C3A] hover:bg-[#182852] text-white text-sm font-extrabold shadow-sm"
                >
                  <LogIn className="w-4 h-4 text-[#5DE0E6]" />
                  <span>Login / Daftar</span>
                </Link>
              )}
            </div>
          </div>,
          document.body
        )}

      {/* Modal Notifikasi Akses Masuk Diperlukan */}
      <LoginRequiredModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        redirectPath="/latihan"
      />

      {/* Welcome Modal (opsional via event) */}
      <WelcomeModal
        isOpen={isWelcomeModalOpen}
        onClose={handleCloseWelcomeModal}
      />

      {/* Pop-up Step-by-Step Panduan Carbonova (di dekat ikon menu) */}
      <PanduanCard
        isOpen={isPanduanOpen}
        stepIndex={guideStep}
        instanceKey={panduanKey}
        onNext={() => setGuideStep((s) => Math.min(s + 1, GUIDE_STEPS.length - 1))}
        onPrev={() => setGuideStep((s) => Math.max(s - 1, 0))}
        onSkip={handleClosePanduan}
      />
    </>
  )
}
