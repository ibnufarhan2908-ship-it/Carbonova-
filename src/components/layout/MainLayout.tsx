import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../navigation/Navbar'
import Footer from './Footer'

export default function MainLayout() {
  const { pathname } = useLocation()

  // Scroll to top whenever route changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col lg:flex-row bg-[#F5F7FB] text-[#1D2939]">
      <Navbar />
      <div className="flex-1 w-full min-w-0 flex flex-col pb-16 lg:pb-0">
        <main className="flex-1 w-full max-w-full min-w-0">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}
