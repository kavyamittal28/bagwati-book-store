import { useState } from 'react'
import { Link } from 'react-router-dom'

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Catalog' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [subError, setSubError] = useState('')

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubError('Please enter a valid email.')
      return
    }
    setSubscribed(true)
    setSubError('')
  }

  return (
    <footer className="bg-[#0f0e1a] text-gray-300 relative overflow-hidden">
      {/* Subtle decorative gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-600/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 pb-12 border-b border-white/[0.06]">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-6 w-fit group">
              <img src="/logo.png" alt="Bhagwati Book Centre" className="h-10 w-auto brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity" />
              <div>
                <span className="text-white font-bold text-[15px] font-serif block tracking-tight">Bhagwati Book Centre</span>
                <span className="text-amber-500/80 text-[10px] font-semibold uppercase tracking-[0.2em]">Since 1994</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-[260px]">
              India's trusted destination for quality books. Serving readers, schools, and libraries for over 30 years.
            </p>
            <address className="not-italic flex flex-col gap-3 text-gray-400 text-sm">
              <a href="https://maps.app.goo.gl/Rdh8UHGwYejWKdbQ6" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-amber-400 transition-colors group">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-500/60 group-hover:text-amber-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span>Court Road, Arya Smaj Chowk,<br />Bathinda, India 151001</span>
              </a>
              <a href="tel:+917589453438" className="flex items-center gap-3 hover:text-amber-400 transition-colors group">
                <svg className="w-4 h-4 flex-shrink-0 text-amber-500/60 group-hover:text-amber-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                +91 75894 53438
              </a>
              <a href="mailto:bhagwatibookcenter@gmail.com" className="flex items-center gap-3 hover:text-amber-400 transition-colors group">
                <svg className="w-4 h-4 flex-shrink-0 text-amber-500/60 group-hover:text-amber-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                bhagwatibookcenter@gmail.com
              </a>
            </address>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-[13px] mb-5 uppercase tracking-[0.15em]">Quick Links</h3>
            <ul className="flex flex-col gap-3 list-none">
              {QUICK_LINKS.map((l, i) => (
                <li key={`${l.to}-${i}`}>
                  <Link to={l.to} className="text-gray-400 text-sm hover:text-white transition-colors flex items-center gap-2.5 group">
                    <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-amber-500 transition-colors" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold text-[13px] mb-5 uppercase tracking-[0.15em]">Connect</h3>
            <ul className="flex flex-col gap-3 list-none">
              <li>
                <a
                  href="https://www.instagram.com/bhagwati_book_centre"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 text-sm hover:text-white transition-colors flex items-center gap-3 group"
                >
                  <span className="w-8 h-8 bg-white/[0.06] rounded-lg flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-purple-500 group-hover:to-pink-500 transition-all">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </span>
                  Instagram
                </a>
              </li>
              {[
                { label: 'Our Story', to: '/about' },
                { label: 'Quality Assurance', to: '/about' },
                { label: 'Admin Portal', to: '/admin/login' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-gray-400 text-sm hover:text-white transition-colors flex items-center gap-2.5 group">
                    <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-amber-500 transition-colors" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-[13px] mb-2 uppercase tracking-[0.15em]">Stay Updated</h3>
            <p className="text-gray-500 text-sm mb-4">Get notified about new collections and offers.</p>
            {subscribed ? (
              <div className="bg-green-900/20 border border-green-800/30 text-green-400 text-xs rounded-xl px-4 py-3.5 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                You're subscribed!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} id="newsletter-form" noValidate>
                <div className="flex gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">Your email address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setSubError('') }}
                    placeholder="Your email"
                    className={`flex-1 border rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/60 focus:border-transparent transition-all bg-white/[0.05] ${subError ? 'border-red-500/50' : 'border-white/[0.08]'}`}
                    aria-invalid={!!subError}
                    aria-describedby={subError ? 'newsletter-error' : undefined}
                  />
                  <button
                    type="submit"
                    className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-amber-600/20 hover:-translate-y-[1px] active:translate-y-0"
                    aria-label="Subscribe to newsletter"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </button>
                </div>
                {subError && (
                  <p id="newsletter-error" className="text-red-400 text-xs mt-1.5" role="alert">{subError}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-gray-600 text-xs">&copy; 2026 Bhagwati Book Centre. All rights reserved.</p>
          <nav aria-label="Footer legal links">
            <ul className="flex gap-5 list-none">
              {['Terms', 'Privacy', 'Refunds'].map(l => (
                <li key={l}>
                  <a href="#" className="text-gray-600 text-xs hover:text-gray-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
