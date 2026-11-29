import { useState, useEffect } from 'react'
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
  ChevronDown,
  ArrowRight,
  LayoutDashboard,
  LogOut,
  LogIn,
  Lock,
} from 'lucide-react'
import { LESSON_MODULES } from '../../data/lessons'
import { useAuth } from '../../context/AuthContext'
import LoginRequiredModal from '../auth/LoginRequiredModal'
import WelcomeModal from '../home/WelcomeModal'
import PanduanModal from '../home/PanduanModal'
import { isModuleFree } from '../../utils/freemium'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [materiDropdownOpen, setMateriDropdownOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(false)
  const [isPanduanOpen, setIsPanduanOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  // Listener untuk membuka kembali Welcome Modal melalui event (tombol Tentang masih bisa)
  useEffect(() => {
    const handleOpen = () => setIsWelcomeModalOpen(true)
    window.addEventListener('carbonova:open_welcome', handleOpen)
    return () => window.removeEventListener('carbonova:open_welcome', handleOpen)
  }, [])

  const handleCloseWelcomeModal = () => {
    localStorage.setItem('carbonova_welcome_seen', 'true')
    setIsWelcomeModalOpen(false)
    window.dispatchEvent(new Event('carbonova:welcome_closed'))
  }

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false)
    setMateriDropdownOpen(false)
  }, [location.pathname])

  const isActive = (path: string) => {
    if (path === '/beranda') {
      return location.pathname === '/beranda' || location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  // Navigasi tautan: tombol Tentang buka WelcomeModal, Panduan buka PanduanModal
  const handleNavLinkClick = (e: React.MouseEvent, path: string) => {
    if (path === '/tentang') {
      e.preventDefault()
      setIsWelcomeModalOpen(true)
      setMobileMenuOpen(false)
      return
    }
    if (path === '/panduan') {
      e.preventDefault()
      setIsPanduanOpen(true)
      setMobileMenuOpen(false)
      return
    }
    setMobileMenuOpen(false)
  }

  const navLinks: {
    name: string
    path: string
    icon: typeof Atom
    emoji: string
    iconBg: string
    iconColor: string
    activeIconBg: string
    activeIconColor: string
    hasDropdown?: boolean
    dataTour?: string
  }[] = [
    {
      name: 'Beranda',
      path: '/beranda',
      icon: Atom,
      emoji: '🏠',
      iconBg: 'bg-amber-400/25',
      iconColor: 'text-amber-200',
      activeIconBg: 'bg-amber-100',
      activeIconColor: 'text-amber-600',
      dataTour: 'home',
    },
    {
      name: 'Materi',
      path: '/materi',
      icon: BookOpen,
      emoji: '📚',
      iconBg: 'bg-sky-400/25',
      iconColor: 'text-sky-200',
      activeIconBg: 'bg-sky-100',
      activeIconColor: 'text-sky-600',
      hasDropdown: true,
      dataTour: 'materi',
    },
    {
      name: 'Molecule Explorer',
      path: '/molekul',
      icon: Compass,
      emoji: '🧬',
      iconBg: 'bg-pink-400/25',
      iconColor: 'text-pink-200',
      activeIconBg: 'bg-pink-100',
      activeIconColor: 'text-pink-600',
      dataTour: 'molecule',
    },
    {
      name: 'Carbon Lab',
      path: '/lab',
      icon: FlaskConical,
      emoji: '🧪',
      iconBg: 'bg-violet-400/25',
      iconColor: 'text-violet-200',
      activeIconBg: 'bg-violet-100',
      activeIconColor: 'text-violet-600',
      dataTour: 'carbonlab',
    },
    {
      name: 'Latihan Soal',
      path: '/latihan',
      icon: GraduationCap,
      emoji: '🎯',
      iconBg: 'bg-lime-400/25',
      iconColor: 'text-lime-200',
      activeIconBg: 'bg-emerald-100',
      activeIconColor: 'text-emerald-600',
      dataTour: 'latihan',
    },
    {
      name: 'Riwayat Kuis',
      path: '/riwayat',
      icon: History,
      emoji: '🏆',
      iconBg: 'bg-orange-400/25',
      iconColor: 'text-orange-200',
      activeIconBg: 'bg-orange-100',
      activeIconColor: 'text-orange-600',
    },
    {
      name: 'Tentang',
      path: '/tentang',
      icon: Info,
      emoji: '💡',
      iconBg: 'bg-yellow-400/25',
      iconColor: 'text-yellow-200',
      activeIconBg: 'bg-yellow-100',
      activeIconColor: 'text-yellow-600',
      dataTour: 'tentang',
    },
    {
      name: 'Panduan',
      path: '/panduan',
      icon: HelpCircle,
      emoji: '📖',
      iconBg: 'bg-cyan-300/25',
      iconColor: 'text-cyan-100',
      activeIconBg: 'bg-teal-100',
      activeIconColor: 'text-teal-600',
    },
  ]

  const dashboardPath = user?.role === 'teacher' ? '/guru/dashboard' : '/siswa/dashboard'
  const dashboardLabel = user?.role === 'teacher' ? 'Dashboard Guru' : 'Dashboard Siswa'

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/90 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo Brand */}
          <Link
            to={isAuthenticated ? dashboardPath : '/'}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-xl p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#101C3A] via-[#152a57] to-[#1DAA9A] p-[2px] shadow-sm group-hover:shadow-md transition-shadow">
              <div className="w-full h-full bg-[#101C3A] rounded-[10px] flex items-center justify-center">
                <Atom className="w-5 h-5 text-[#5DE0E6] group-hover:rotate-45 transition-transform duration-500" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-[#101C3A] flex items-center gap-1">
                Carbonova
                <span className="w-2 h-2 rounded-full bg-[#1DAA9A] inline-block"></span>
              </span>
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                Kimia Karbon SMA
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.path)

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.path}
                    className="relative"
                    onMouseEnter={() => setMateriDropdownOpen(true)}
                    onMouseLeave={() => setMateriDropdownOpen(false)}
                  >
                    <Link
                      to={link.path}
                      data-tour={link.dataTour}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                        active
                          ? 'text-[#101C3A] bg-slate-100 font-bold'
                          : 'text-slate-600 hover:text-[#101C3A] hover:bg-slate-50'
                      }`}
                    >
                      <link.icon className={`w-4 h-4 ${active ? 'text-[#1DAA9A]' : 'text-slate-400'}`} />
                      {link.name}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          materiDropdownOpen ? 'rotate-180 text-[#1DAA9A]' : 'text-slate-400'
                        }`}
                      />
                    </Link>

                    {/* Dropdown Menu */}
                    {materiDropdownOpen && (
                      <div className="absolute top-full left-0 w-80 pt-2 z-50">
                        <div className="bg-white rounded-2xl p-3 shadow-xl border border-slate-200/90 space-y-1">
                          <div className="px-3 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                              Modul Senyawa Karbon
                            </span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700">
                              6 Modul
                            </span>
                          </div>
                          {LESSON_MODULES.map((module) => (
                            <Link
                              key={module.id}
                              to={`/materi?modul=${module.slug}`}
                              className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                            >
                              <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-teal-50 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-slate-600 group-hover:text-teal-700">
                                {module.moduleNumber}
                              </div>
                              <div className="flex flex-col">
                                <span className="text-xs font-bold text-slate-800 group-hover:text-teal-700 flex items-center gap-1.5">
                                  {module.title}
                                  {!isModuleFree(module.slug) && (
                                    <Lock className="w-3 h-3 text-amber-500 shrink-0" />
                                  )}
                                </span>
                                <span className="text-[11px] text-slate-500 line-clamp-1">
                                  {module.subtitle}
                                </span>
                              </div>
                            </Link>
                          ))}
                          <div className="pt-1.5 border-t border-slate-100">
                            <Link
                              to="/materi"
                              className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 hover:bg-teal-50 text-xs font-bold text-teal-700 transition-colors"
                            >
                              <span>Buka Semua Modul</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  data-tour={link.dataTour}
                  onClick={(e) => handleNavLinkClick(e, link.path)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    active
                      ? 'text-[#101C3A] bg-slate-100/90 font-bold'
                      : 'text-slate-600 hover:text-[#101C3A] hover:bg-slate-50'
                  }`}
                >
                  <link.icon className={`w-4 h-4 ${active ? 'text-[#1DAA9A]' : 'text-slate-400'}`} />
                  {link.name}
                </Link>
              )
            })}
          </nav>

          {/* User Auth Section & Mobile Hamburger Button */}
          <div className="flex items-center gap-2.5">
            {isAuthenticated && user ? (
              <div className="hidden sm:flex items-center gap-2">
                {/* Link to Role Dashboard */}
                <Link
                  to={dashboardPath}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    location.pathname.startsWith(dashboardPath)
                      ? 'bg-teal-50 text-teal-800 border border-teal-200'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-teal-600" />
                  <span>{dashboardLabel}</span>
                </Link>

                {/* Profile Pill */}
                <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#101C3A] to-[#1DAA9A] text-white flex items-center justify-center text-xs font-bold shadow-2xs">
                    {user.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-slate-800 max-w-[100px] truncate leading-tight">
                      {user.name}
                    </span>
                    <span className="text-[10px] font-semibold text-teal-600 uppercase">
                      {user.role === 'teacher' ? 'Guru' : 'Siswa'}
                    </span>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors ml-1 cursor-pointer"
                  title="Keluar dari sesi"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-[#101C3A] hover:bg-[#182852] text-white text-xs font-bold shadow-sm hover:shadow transition-all"
                  aria-label="Login atau Daftar Akun"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#5DE0E6]" />
                  <span>Login / Daftar</span>
                </Link>
              </div>
            )}

            {/* Mobile menu toggle button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-[#101C3A] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Left Sidebar Drawer (Playful Gradient) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-slate-950/45 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false)
          }}
        >
          <aside
            className="w-72 max-w-[85vw] h-full bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-2xl flex flex-col justify-between p-5 overflow-y-auto animate-in slide-in-from-left duration-200"
            aria-label="Sidebar Navigasi"
          >
            <div className="space-y-4">
              {/* Header Sidebar */}
              <div className="flex items-center justify-between pb-3 border-b border-white/20">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-sm">
                    <Atom className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-extrabold tracking-tight text-white leading-tight">
                      Carbonova
                    </span>
                    <span className="text-[10px] font-semibold text-white/80 uppercase tracking-wider">
                      Kimia Karbon SMA
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                  aria-label="Tutup sidebar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Profil User di Sidebar */}
              {isAuthenticated && user && (
                <div className="p-3 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-white text-teal-700 flex items-center justify-center font-extrabold text-xs shrink-0 shadow-xs">
                      {user.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{user.name}</p>
                      <p className="text-[11px] text-white/85 font-semibold uppercase">
                        {user.role === 'teacher' ? 'Guru' : 'Siswa'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-white bg-rose-500/80 hover:bg-rose-500 rounded-xl transition-colors shrink-0 cursor-pointer"
                    title="Logout"
                    aria-label="Keluar"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}

              {isAuthenticated && (
                <Link
                  to={dashboardPath}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-bold transition-all shadow-sm ${
                    location.pathname.startsWith(dashboardPath)
                      ? 'bg-white text-[#101C3A] shadow-md'
                      : 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <LayoutDashboard
                      className={`w-4 h-4 ${
                        location.pathname.startsWith(dashboardPath) ? 'text-teal-600' : 'text-amber-200'
                      }`}
                    />
                    <span>{dashboardLabel}</span>
                  </span>
                  {location.pathname.startsWith(dashboardPath) && <span>✨</span>}
                </Link>
              )}

              {/* Daftar Menu Playful */}
              <nav className="space-y-1.5">
                {navLinks.map((link) => {
                  const active =
                    isActive(link.path) ||
                    (link.path === '/panduan' && isPanduanOpen) ||
                    (link.path === '/tentang' && isWelcomeModalOpen)

                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      data-tour={link.dataTour}
                      onClick={(e) => handleNavLinkClick(e, link.path)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-2xl text-sm transition-all ${
                        active
                          ? 'bg-white text-[#101C3A] font-extrabold shadow-md scale-[1.01]'
                          : 'text-white/95 hover:bg-white/15 hover:text-white font-semibold'
                      }`}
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
                      {active && (
                        <span className="text-base leading-none shrink-0 ml-2" aria-hidden="true">
                          {link.emoji}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </nav>
            </div>

            {/* Footer Sidebar */}
            <div className="pt-4 mt-4 border-t border-white/20">
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-white/15 hover:bg-rose-500 text-white text-xs font-bold border border-white/25 transition-all shadow-sm cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Keluar dari Akun</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-white hover:bg-slate-50 text-[#101C3A] text-sm font-extrabold shadow-md transition-all"
                >
                  <LogIn className="w-4 h-4 text-teal-600" />
                  <span>Login / Daftar</span>
                </Link>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Modal Notifikasi Akses Masuk Diperlukan */}
      <LoginRequiredModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        redirectPath="/latihan"
      />

      {/* Welcome Modal Perkenalan Carbonova */}
      <WelcomeModal
        isOpen={isWelcomeModalOpen}
        onClose={handleCloseWelcomeModal}
      />

      {/* Modal Panduan Cara Pakai */}
      <PanduanModal
        isOpen={isPanduanOpen}
        onClose={() => setIsPanduanOpen(false)}
      />
    </header>
  )
}
