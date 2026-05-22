import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

const ANNOUNCEMENTS = [
  'Trusted by 12M+ readers across India',
  'Serving quality books since 1994',
  'Special bulk pricing for schools & libraries',
  'Direct from publishers — best prices guaranteed',
]

function AnnouncementBar() {
  const doubled = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS]
  return (
    <div className="bg-[#1e1b4b] text-white py-1.5 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-5 sm:gap-10 whitespace-nowrap">
        {doubled.map((text, i) => (
          <span key={i} className="flex items-center gap-2 sm:gap-2.5 text-[11px] sm:text-xs tracking-wide font-medium opacity-90">
            <span className="w-1 h-1 rounded-full bg-amber-400 flex-shrink-0" />
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { totalItems } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [location])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isActive = (to) => {
    return to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
  }

  return (
    <>
      <AnnouncementBar />
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass shadow-lg shadow-black/[0.04] border-b border-gray-200/60'
            : 'bg-white border-b border-gray-100'
        }`}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-[68px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3 flex-shrink-0 group focus-ring rounded-lg" id="navbar-logo">
              <img src="/logo.png" alt="Bhagwati Book Centre" className="h-8 sm:h-9 md:h-10 w-auto group-hover:scale-105 transition-transform duration-300" />
              <div className="flex flex-col leading-tight">
                <span className="text-gray-900 font-bold text-sm sm:text-[15px] font-serif tracking-tight">Bhagwati Book Centre</span>
                <span className="text-[10px] text-amber-700 font-semibold tracking-[0.15em] uppercase hidden sm:block">Est. 1994</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-0.5 list-none" role="list">
              {NAV_LINKS.map((link, i) => (
                <li key={`${link.to}-${i}`}>
                  <Link
                    to={link.to}
                    className={`relative px-4 py-2 rounded-lg text-[13px] font-semibold tracking-tight transition-all focus-ring ${
                      isActive(link.to)
                        ? 'text-indigo-900'
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/80'
                    }`}
                    aria-current={isActive(link.to) ? 'page' : undefined}
                  >
                    {link.label}
                    {isActive(link.to) && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-amber-600 rounded-full animate-reveal-line" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/cart"
                className="relative p-2.5 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100/80 transition-all focus-ring"
                aria-label={`Cart${totalItems > 0 ? ` — ${totalItems} item${totalItems !== 1 ? 's' : ''}` : ''}`}
              >
                <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 bg-amber-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1.5 animate-scale-in shadow-sm">
                    {totalItems}
                  </span>
                )}
              </Link>

              <Link
                to="/contact"
                className="bg-[#1e1b4b] hover:bg-[#312e81] text-white text-[13px] font-semibold px-5 py-2.5 rounded-xl transition-all focus-ring hover:shadow-lg hover:shadow-indigo-900/15 hover:-translate-y-[1px] active:translate-y-0"
                id="navbar-inquiry-btn"
              >
                Bulk Order Inquiry
              </Link>
            </div>

            {/* Mobile cart + Hamburger */}
            <div className="flex items-center gap-1 md:hidden">
              <Link
                to="/cart"
                className="relative p-2.5 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors"
                aria-label="Cart"
              >
                <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-amber-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1">
                    {totalItems}
                  </span>
                )}
              </Link>

              <button
                id="hamburger-btn"
                onClick={() => setMobileOpen(v => !v)}
                className="p-2.5 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors focus-ring"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  {mobileOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden" id="mobile-menu">
          <div className="absolute inset-0 bg-black/30 animate-backdrop-in" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-[min(280px,85vw)] bg-white shadow-2xl flex flex-col drawer-enter">
            {/* Drawer header */}
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
                <img src="/logo.png" alt="Bhagwati Book Centre" className="h-9 w-auto" />
                <div>
                  <span className="text-gray-900 font-bold text-sm font-serif block">Bhagwati Book Centre</span>
                  <span className="text-[9px] text-amber-700 font-semibold tracking-[0.15em] uppercase">Est. 1994</span>
                </div>
              </Link>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Drawer nav */}
            <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
              {NAV_LINKS.map((link, i) => (
                <Link
                  key={`${link.to}-${i}`}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-[15px] font-medium transition-all ${
                    isActive(link.to)
                      ? 'bg-indigo-50 text-indigo-900 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  style={{ animationDelay: `${i * 50}ms` }}
                  aria-current={isActive(link.to) ? 'page' : undefined}
                >
                  {link.label}
                  {isActive(link.to) && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-600" />}
                </Link>
              ))}
            </nav>

            {/* Drawer footer */}
            <div className="p-4 border-t border-gray-100 space-y-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center bg-[#1e1b4b] hover:bg-[#312e81] text-white font-semibold text-sm px-4 py-3 rounded-xl transition-colors"
              >
                Bulk Order Inquiry
              </Link>
              <p className="text-center text-[10px] text-gray-400 font-medium">
                Bathinda, Punjab · Since 1994
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
