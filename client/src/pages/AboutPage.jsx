import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'

const TIMELINE = [
  { year: 'The Beginning (1994)', desc: 'Bhagwati Book Centre was established by our founders to provide premium quality books to readers across India.' },
  { year: 'National Expansion (2005)', desc: 'We expanded our operations to a state-of-the-art distribution center, reaching readers nationwide.' },
  { year: 'Quality Standards (2018)', desc: 'Recognised as an industry leader with international quality certifications and literary awards.' },
]

const PILLARS = [
  {
    color: 'bg-[#1e1b4b]',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    title: 'Quality Content',
    desc: 'Quality isn\'t just a promise; it\'s our culture. Every single book we curate undergoes rigorous review to ensure it meets our high standards.'
  },
  {
    color: 'bg-amber-600',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: 'Premium Selection',
    desc: 'We source the finest editions and titles, always striving to elevate the reading experience globally to stand out anywhere in the world.'
  },
  {
    color: 'bg-emerald-600',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: 'Eco-Friendly Printing',
    desc: 'Committed to sustainability, we partner with publishers who use eco-conscious materials and printing processes for a cleaner environment.'
  },
]

const STATS = [
  { val: '30+', label: 'Years Experience' },
  { val: '5000+', label: 'Books' },
  { val: '12M+', label: 'Happy Readers' },
  { val: '100%', label: 'Satisfaction' },
]

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('revealed')
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return ref
}

export default function AboutPage() {
  const legacyRef = useReveal()
  const philosophyRef = useReveal()

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative bg-[#0f0e1a] text-white overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1481627546652-09836f699757?w=1600&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0e1a]/85 via-[#1e1b4b]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e1a] via-transparent to-transparent opacity-60" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-28">
          <span className="inline-flex items-center bg-amber-600/90 text-white text-[11px] font-semibold px-4 py-2 rounded-full mb-6 uppercase tracking-[0.15em] animate-fade-in">
            <svg className="w-3.5 h-3.5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
            EST. 1994 &middot; BATHINDA, PUNJAB
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 max-w-2xl font-serif tracking-tight animate-slide-up">
            Empowering Minds<br />through Every Page
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-xl font-medium animate-slide-up delay-2" style={{ opacity: 0 }}>
            Celebrating three decades of literary excellence, quality, and customer trust.
          </p>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full h-auto">
            <path d="M0 60V20C360 0 720 40 1080 20C1260 10 1380 30 1440 20V60H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Our Legacy */}
      <section ref={legacyRef} className="reveal-section py-14 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 lg:gap-20 items-start">
            <div>
              <p className="text-amber-700 text-[11px] font-semibold uppercase tracking-[0.15em] mb-3">Our Heritage</p>
              <h2 className="text-3xl sm:text-[2.5rem] font-bold text-gray-900 mb-6 font-serif tracking-tight leading-tight">Our Legacy of Excellence</h2>
              <p className="text-gray-500 text-[15px] leading-relaxed mb-10">
                Since our inception in 1994, Bhagwati Book Centre has been at the forefront of the publishing and book industry. What started as a small family-run bookstore has transformed into a national leader in high-quality literature distribution, driven by a relentless pursuit of customer satisfaction.
              </p>

              {/* Timeline */}
              <div className="flex flex-col gap-8">
                {TIMELINE.map((t, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-[#1e1b4b] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-900/20">
                        <span className="text-white text-xs font-bold">{i + 1}</span>
                      </div>
                      {i < TIMELINE.length - 1 && <div className="w-0.5 flex-1 bg-gradient-to-b from-indigo-200 to-transparent mt-2" />}
                    </div>
                    <div className="pb-6">
                      <h3 className="text-gray-900 font-bold text-lg mb-1.5 font-serif tracking-tight">{t.year}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="rounded-2xl overflow-hidden shadow-lg img-zoom">
                <img
                  src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=80"
                  alt="Readers browsing books in a warm, well-lit reading space"
                  loading="lazy"
                  className="w-full h-48 sm:h-64 object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg translate-y-8 img-zoom">
                <img
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80"
                  alt="Stacks of quality books in our distribution center"
                  loading="lazy"
                  className="w-full h-48 sm:h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Philosophy */}
      <section ref={philosophyRef} className="reveal-section py-14 sm:py-24 bg-[#f5f0e8] paper-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-amber-700 text-[11px] font-semibold uppercase tracking-[0.15em] mb-3">What Drives Us</p>
            <h2 className="text-3xl sm:text-[2.5rem] font-bold text-gray-900 mb-4 font-serif tracking-tight">Core Philosophy</h2>
            <div className="w-12 h-1 bg-amber-600 rounded-full mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PILLARS.map(pillar => (
              <div key={pillar.title} className="bg-white rounded-2xl border border-gray-100 p-8 card-hover">
                <div className={`w-14 h-14 ${pillar.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}>
                  {pillar.icon}
                </div>
                <h3 className="text-gray-900 font-bold text-xl mb-4 font-serif tracking-tight">{pillar.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 sm:py-24 bg-[#1e1b4b] text-white relative overflow-hidden grain">
        <div className="absolute inset-0 paper-texture opacity-10" />
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-indigo-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-5xl font-bold text-amber-400 mb-2 font-serif tracking-tight">{s.val}</div>
                <div className="text-indigo-300/70 text-xs sm:text-sm uppercase tracking-[0.15em] font-semibold">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
