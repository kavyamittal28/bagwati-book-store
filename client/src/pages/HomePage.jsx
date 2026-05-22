import { Link } from 'react-router-dom'
import { useEffect, useState, useRef } from 'react'

const WHY_CHOOSE = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    color: 'bg-indigo-50 text-indigo-700',
    title: 'Quality Selection',
    desc: 'Every book is carefully curated to ensure the best reading experience. From classics to latest bestsellers.'
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
      </svg>
    ),
    color: 'bg-amber-50 text-amber-700',
    title: 'Best Prices',
    desc: 'Direct from major publishers — we guarantee the most competitive prices on all titles.'
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    color: 'bg-emerald-50 text-emerald-700',
    title: 'Efficient Delivery',
    desc: 'Specialized logistics network ensures safe and timely delivery for all orders nationwide.'
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    color: 'bg-violet-50 text-violet-700',
    title: 'Bulk & Case Orders',
    desc: 'Order by the piece or by the case. Special pricing for schools, libraries, and institutions.'
  },
]

const STATS = [
  { value: 30, suffix: '+', label: 'Years of Trust' },
  { value: 5000, suffix: '+', label: 'Book Titles' },
  { value: 12, suffix: 'M+', label: 'Happy Readers' },
  { value: 500, suffix: '+', label: 'Publishers' },
]

function AnimatedCounter({ value, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          function tick(now) {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * value))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value, duration])

  return <span ref={ref}>{count.toLocaleString('en-IN')}{suffix}</span>
}

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return ref
}

export default function HomePage() {
  const [brands, setBrands] = useState([])
  const [categories, setCategories] = useState([])

  const publishersRef = useReveal()
  const categoriesRef = useReveal()
  const whyUsRef = useReveal()
  const ctaRef = useReveal()

  useEffect(() => {
    fetch('/api/brands').then(r => r.json()).then(d => setBrands(Array.isArray(d) ? d : [])).catch(() => {})
    fetch('/api/categories').then(r => r.json()).then(d => setCategories(Array.isArray(d) ? d : [])).catch(() => {})
  }, [])

  return (
    <main className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative bg-[#0f0e1a] text-white overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1600&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        {/* Overlay layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0e1a]/90 via-[#1e1b4b]/80 to-amber-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e1a] via-transparent to-transparent opacity-60" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 bg-white/[0.08] backdrop-blur-sm border border-white/[0.12] text-amber-300 text-[11px] font-semibold px-4 py-2 rounded-full mb-8 animate-fade-in">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
              Since 1994 &middot; Bathinda, Punjab
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.08] mb-6 font-serif tracking-tight animate-slide-up">
              Your Trusted Source for
              <span className="block text-amber-400 mt-2 italic">Quality Books</span>
            </h1>

            {/* Subtitle */}
            <p className="text-gray-300 text-base sm:text-lg max-w-xl mb-10 leading-relaxed animate-slide-up delay-2" style={{ opacity: 0 }}>
              Discover India's finest collection of books at unbeatable prices. Order by piece or by the case — we serve every reader.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start gap-3 animate-slide-up delay-3" style={{ opacity: 0 }}>
              <Link
                to="/products"
                className="group bg-amber-500 hover:bg-amber-400 text-[#1e1b4b] font-bold px-8 py-4 rounded-xl transition-all shadow-xl shadow-amber-500/20 hover:shadow-amber-400/30 hover:-translate-y-[2px] active:translate-y-0 text-center inline-flex items-center gap-2.5 text-[15px]"
                id="hero-shop-btn"
              >
                Browse Catalog
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                to="/contact"
                className="bg-white/[0.08] hover:bg-white/[0.15] backdrop-blur-sm border border-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all text-center text-[15px]"
                id="hero-order-btn"
              >
                Bulk Order Inquiry
              </Link>
            </div>
          </div>

          {/* Floating stats cards (desktop) */}
          <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="bg-white/[0.07] backdrop-blur-md border border-white/[0.1] rounded-2xl px-6 py-4 text-right animate-float"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <p className="text-amber-400 font-bold text-2xl font-serif tracking-tight">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </p>
                <p className="text-white/50 text-[10px] uppercase tracking-[0.15em] font-semibold mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full h-auto">
            <path d="M0 60V20C360 0 720 40 1080 20C1260 10 1380 30 1440 20V60H0Z" fill="#faf7f2"/>
          </svg>
        </div>
      </section>

      {/* Mobile stats */}
      <section className="lg:hidden bg-[#1e1b4b] py-6 sm:py-7 -mt-1">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-2">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <p className="text-amber-400 font-bold text-lg sm:text-xl font-serif tracking-tight">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </p>
                <p className="text-indigo-300 text-[10px] sm:text-[9px] uppercase tracking-wider font-semibold mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-white border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-6 sm:gap-10 flex-wrap text-sm text-gray-500">
            {['Verified Publishers', 'Competitive Pricing', 'Piece & Case Orders', 'Secure Payments'].map(item => (
              <span key={item} className="flex items-center gap-2 font-medium text-[13px]">
                <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Publishers ── */}
      <section ref={publishersRef} className="reveal-section py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-amber-700 text-[11px] font-semibold uppercase tracking-[0.15em] mb-2">Our Partners</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-serif tracking-tight">Trusted Publishers</h2>
            </div>
            <Link to="/products" className="text-indigo-800 hover:text-indigo-600 text-sm font-semibold transition-colors flex items-center gap-1.5 group">
              Browse All
              <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </Link>
          </div>

          {brands.length === 0 ? (
            <div className="text-gray-400 text-sm text-center py-12">No publishers added yet.</div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 scrollbar-hide">
              {brands.map(brand => (
                <Link
                  key={brand.id}
                  to={`/products?brand=${encodeURIComponent(brand.name)}`}
                  className="group flex flex-col items-center gap-3 bg-white border border-gray-100 rounded-2xl p-5 card-hover flex-shrink-0 w-36"
                >
                  <div className="w-16 h-16 rounded-xl bg-gray-50 overflow-hidden flex items-center justify-center flex-shrink-0 border border-gray-100 group-hover:border-indigo-200 transition-colors">
                    {brand.image_url
                      ? <img src={brand.image_url} alt={brand.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      : <svg className="w-6 h-6 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" /></svg>
                    }
                  </div>
                  <p className="text-gray-900 font-semibold text-sm text-center leading-tight font-serif group-hover:text-indigo-700 transition-colors">{brand.name}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Categories ── */}
      <section ref={categoriesRef} className="reveal-section py-14 sm:py-20 bg-[#f5f0e8] paper-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-amber-700 text-[11px] font-semibold uppercase tracking-[0.15em] mb-2">Explore</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-serif tracking-tight">Shop by Category</h2>
            </div>
            <Link to="/products" className="text-indigo-800 hover:text-indigo-600 text-sm font-semibold transition-colors flex items-center gap-1.5 group">
              View All
              <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </Link>
          </div>

          {categories.length === 0 ? (
            <div className="text-gray-400 text-sm text-center py-12">No categories added yet.</div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 scrollbar-hide">
              {categories.map(cat => (
                <Link
                  key={cat.id}
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="group relative rounded-2xl overflow-hidden bg-gray-200 flex-shrink-0 w-40 h-52 sm:w-48 sm:h-60 flex items-end card-hover"
                >
                  {cat.image_url
                    ? <img src={cat.image_url} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    : <div className="absolute inset-0 bg-gradient-to-br from-[#1e1b4b] to-[#312e81] flex items-center justify-center">
                        <svg className="w-12 h-12 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                      </div>
                  }
                  <div className="relative w-full bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-5">
                    <p className="text-white font-bold text-[15px] font-serif">{cat.name}</p>
                    {cat.description && <p className="text-white/60 text-xs truncate mt-1">{cat.description}</p>}
                    <span className="inline-flex items-center gap-1 text-amber-400 text-[10px] font-semibold mt-2 uppercase tracking-wider opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                      View Books
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section ref={whyUsRef} className="reveal-section py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-20 items-center">
            <div className="order-2 md:order-1">
              <p className="text-amber-700 text-[11px] font-semibold uppercase tracking-[0.15em] mb-3">Why Us</p>
              <h2 className="text-3xl sm:text-[2.5rem] font-bold text-gray-900 mb-6 font-serif tracking-tight leading-tight">Why Choose<br />Bhagwati Book Centre</h2>
              <p className="text-gray-500 text-[15px] mb-10 leading-relaxed max-w-md">
                Since 1994, we've been at the forefront of the book industry. Our commitment to quality, diversity and unbeatable pricing sets us apart.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE.map(item => (
                  <div key={item.title} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50/80 transition-colors group">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color} group-hover:scale-105 transition-transform`}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-bold text-sm mb-1 font-serif">{item.title}</h3>
                      <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2 relative">
              <div className="rounded-3xl overflow-hidden h-64 sm:h-[28rem] shadow-2xl shadow-gray-900/10 img-zoom">
                <img
                  src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80"
                  alt="Stack of beautifully bound books on wooden shelf"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white rounded-2xl shadow-xl shadow-gray-900/8 border border-gray-100 p-4 animate-float hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </div>
                  <div>
                    <p className="text-gray-900 font-bold text-sm">Best Price Guarantee</p>
                    <p className="text-gray-400 text-xs">Direct from publishers</p>
                  </div>
                </div>
              </div>
              {/* Decorative accent */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-amber-100 rounded-full opacity-60 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section ref={ctaRef} className="reveal-section py-16 sm:py-28 bg-[#1e1b4b] relative overflow-hidden grain">
        <div className="absolute inset-0 paper-texture opacity-10" />
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-indigo-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-amber-500/25 animate-float">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-serif tracking-tight">Ready to place your order?</h2>
          <p className="text-indigo-200 text-base sm:text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            Browse our catalog to check prices, or contact our team for bulk pricing and custom requirements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/products"
              className="flex items-center gap-2 bg-white text-[#1e1b4b] font-bold px-10 py-4 rounded-xl hover:bg-gray-100 transition-all shadow-xl hover:-translate-y-[2px] active:translate-y-0 w-full sm:w-auto justify-center"
              id="cta-catalog-btn"
            >
              Check Prices
            </Link>
            <a
              href="tel:+917589453438"
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-[#1e1b4b] font-bold px-10 py-4 rounded-xl transition-all shadow-xl shadow-amber-500/20 hover:-translate-y-[2px] active:translate-y-0 w-full sm:w-auto justify-center"
              id="cta-call-btn"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
