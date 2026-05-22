import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function NotFoundPage() {
  const navigate = useNavigate()
  const [countdown, setCountdown] = useState(10)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          navigate('/')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [navigate])

  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col items-center justify-center px-4 text-center">
      {/* Book decoration */}
      <div className="mb-8 animate-float">
        <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto">
          <svg className="w-10 h-10 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
        </div>
      </div>

      {/* Error code */}
      <div className="text-indigo-600 text-xs font-semibold uppercase tracking-[0.2em] mb-3">
        Error 404
      </div>

      <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 font-serif tracking-tight">
        Page Not Found
      </h1>

      <p className="text-gray-500 text-[15px] max-w-md mb-10 leading-relaxed">
        Looks like this chapter is missing! The page you're looking for doesn't exist or may have been moved.
      </p>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-10">
        <Link
          to="/"
          className="bg-[#1e1b4b] hover:bg-[#312e81] text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-md hover:-translate-y-[1px] active:translate-y-0 w-full sm:w-auto"
          id="go-home-btn"
        >
          <svg className="w-4 h-4 inline mr-1.5 -mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
          Back to Home
        </Link>
        <Link
          to="/products"
          className="bg-white hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-xl border border-gray-200 transition-all w-full sm:w-auto"
          id="browse-products-btn"
        >
          Browse Products
        </Link>
        <Link
          to="/contact"
          className="bg-white hover:bg-gray-50 text-gray-700 font-semibold px-6 py-3 rounded-xl border border-gray-200 transition-all w-full sm:w-auto"
          id="contact-support-btn"
        >
          Contact Support
        </Link>
      </div>

      {/* Auto-redirect notice */}
      <p className="text-gray-400 text-sm">
        Redirecting to home in{' '}
        <span className="text-indigo-600 font-semibold tabular-nums">{countdown}</span>
        {' '}second{countdown !== 1 ? 's' : ''}...
      </p>

      {/* Progress bar */}
      <div className="mt-3 w-48 h-1 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-600 transition-all duration-1000 ease-linear rounded-full"
          style={{ width: `${(countdown / 10) * 100}%` }}
        />
      </div>
    </div>
  )
}
