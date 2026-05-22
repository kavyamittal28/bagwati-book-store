import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function OrderPaymentPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchOrder() {
      try {
        const res = await fetch(`/api/orders/${id}`)
        if (!res.ok) throw new Error('Order not found')
        const data = await res.json()
        setOrder(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchOrder()
  }, [id])

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500 font-medium">Loading secure payment portal…</p>
      </div>
    </div>
  )

  if (error || !order) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm max-w-sm w-full text-center">
        <div className="text-4xl mb-4">⚠️</div>
        <h2 className="text-gray-900 font-bold text-xl mb-2">Order Not Found</h2>
        <p className="text-gray-500 text-sm mb-6">We couldn't find the order you're looking for. It might have been deleted or the link is invalid.</p>
        <Link to="/" className="inline-block bg-[#1e1b4b] text-white font-semibold px-6 py-2 rounded-lg text-sm hover:bg-[#312e81] transition-colors">
          Go to Homepage
        </Link>
      </div>
    </div>
  )

  const isPaid = order.payment_status === 'paid'

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12 px-4 font-sans">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="mb-6">
            <img src="/logo.png" alt="Bhagwati Book Centre" className="h-12 w-auto" />
          </Link>
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 font-serif">Secure Payment Portal</h1>
            <p className="text-gray-500 text-sm mt-1">Order #{order.id.slice(-8).toUpperCase()}</p>
          </div>
        </div>

        {/* Status Card */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden mb-6">
          <div className={`py-4 px-6 flex items-center justify-between border-b border-gray-100 ${isPaid ? 'bg-green-50' : 'bg-amber-50'}`}>
            <span className={`text-sm font-bold uppercase tracking-wider ${isPaid ? 'text-green-700' : 'text-amber-700'}`}>
              {isPaid ? 'Payment Received' : 'Payment Required'}
            </span>
            <span className="text-gray-900 font-bold text-lg font-serif">₹{order.total_amount.toLocaleString('en-IN')}</span>
          </div>

          <div className="p-6 sm:p-8">
            {isPaid ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✅</div>
                <h2 className="text-xl font-bold text-gray-900 mb-2 font-serif">Thank you for your order!</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Your payment has been successfully processed. We'll start preparing your books for shipment right away.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
                {/* QR Code */}
                <div className="flex flex-col items-center">
                  <div className="bg-white p-4 rounded-2xl border-2 border-gray-100 shadow-sm mb-4">
                    <img
                      src="/images/payment-qr.png"
                      alt="Payment QR Code"
                      className="w-40 h-40 sm:w-48 sm:h-48 object-contain"
                      onError={(e) => {
                        e.target.src = "https://placehold.co/400x400?text=Payment+QR"
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-widest mb-1">Scan to Pay via UPI</p>
                  <p className="text-indigo-600 font-bold text-sm">Bhagwati Book Centre</p>
                </div>

                {/* Instructions */}
                <div>
                  <h3 className="text-gray-900 font-bold text-base mb-4 font-serif">How to pay:</h3>
                  <ol className="space-y-4 list-none p-0">
                    {[
                      'Scan the QR code with any UPI app (GPay, PhonePe, Paytm).',
                      'Pay the exact total amount: ₹' + order.total_amount.toLocaleString('en-IN'),
                      'Take a screenshot of the successful payment.',
                      'Share the screenshot on WhatsApp: +91 75894 53438',
                    ].map((step, i) => (
                      <li key={i} className="flex gap-3 text-sm text-gray-600">
                        <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 font-bold text-xs">{i + 1}</span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-8">
                    <a
                      href={`https://wa.me/917589453438?text=${encodeURIComponent(`Hi, I've just paid for my order #${order.id.slice(-8).toUpperCase()}. Here is the screenshot.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 px-6 rounded-xl hover:bg-[#128C7E] transition-all shadow-md hover:scale-105"
                    >
                      <span className="text-xl">💬</span>
                      Share on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h3 className="text-gray-900 font-bold text-lg mb-6 font-serif">Order Summary</h3>
          <div className="space-y-4 mb-6">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between items-start gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="flex-1">
                  <p className="text-gray-900 font-semibold text-sm">{item.product_name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                  </p>
                </div>
                <span className="text-gray-900 font-medium text-sm">₹{(item.quantity * item.price).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-900 font-medium">₹{order.total_amount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Shipping</span>
              <span className="text-green-600 font-bold uppercase text-xs">FREE</span>
            </div>
            <div className="h-px bg-gray-200 my-1" />
            <div className="flex justify-between items-center pt-1">
              <span className="text-gray-900 font-bold text-base font-serif">Total Amount</span>
              <span className="text-indigo-700 font-bold text-xl font-serif">₹{order.total_amount.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <Link to="/" className="flex items-center justify-center gap-2 text-gray-400 hover:text-indigo-600 transition-colors mb-4">
            <img src="/logo.png" alt="Bhagwati Book Centre" className="h-8 w-auto grayscale opacity-50" />
            <span className="text-gray-900 font-bold text-base">Bhagwati Book Centre</span>
          </Link>
          <p className="text-gray-400 text-xs">© 2026 Bhagwati Book Centre. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
