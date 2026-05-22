import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const UPI_ID = 'bhagwatibookcenter@upi'
const STORE_PHONE = '+91 75894 53438'

function QtyStepper({ qty, onChange }) {
  return (
    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
      <button
        onClick={() => onChange(qty - 1)}
        disabled={qty <= 0}
        className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-30 transition-colors font-bold text-base"
        aria-label="Decrease"
      >&minus;</button>
      <span className="w-10 sm:w-9 text-center text-gray-900 text-sm font-medium">{qty}</span>
      <button
        onClick={() => onChange(qty + 1)}
        className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors font-bold text-base"
        aria-label="Increase"
      >+</button>
    </div>
  )
}

function CartItem({ group, onSetQty, onRemoveProduct }) {
  const { productId, name, thumbnail, price, items } = group
  const piecesItem = items.find(i => i.type === 'pieces')
  const casesItem = items.find(i => i.type === 'cases')
  const piecesQty = piecesItem?.qty ?? 0
  const casesQty = casesItem?.qty ?? 0
  const casePcs = (piecesItem || casesItem)?.case_to_piece_qty || 1
  const template = piecesItem || casesItem

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 shadow-sm">
      {/* Thumbnail */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 flex items-center justify-center">
        {thumbnail ? (
          <img src={thumbnail} alt={name} className="w-full h-full object-cover" />
        ) : (
          <svg className="w-6 h-6 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
          </svg>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="text-gray-900 font-semibold text-sm leading-snug font-serif">{name}</h3>
          <button
            onClick={() => onRemoveProduct(productId)}
            className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0 p-0.5"
            aria-label="Remove item"
          >✕</button>
        </div>

        <div className="space-y-2">
          {/* Pieces row */}
          {piecesItem && (
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full uppercase tracking-wider">Pieces</span>
              <div className="flex items-center gap-2">
                {piecesQty > 0 && (
                  <span className="text-xs text-gray-400 font-medium">
                    ₹{(price * piecesQty).toLocaleString('en-IN')}
                  </span>
                )}
                <QtyStepper qty={piecesQty} onChange={qty => onSetQty(productId, 'pieces', qty, template)} />
              </div>
            </div>
          )}

          {/* Cases row */}
          {casesItem && (
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full uppercase tracking-wider">Cases</span>
                <span className="text-[10px] text-gray-400 ml-1.5">({casePcs} pcs/case)</span>
              </div>
              <div className="flex items-center gap-2">
                {casesQty > 0 && (
                  <span className="text-xs text-gray-400 font-medium">
                    ₹{(price * casePcs * casesQty).toLocaleString('en-IN')}
                  </span>
                )}
                <QtyStepper qty={casesQty} onChange={qty => onSetQty(productId, 'cases', qty, template)} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function PlaceOrderModal({ grandTotal, totalPieces, cart, onClose, onSuccess }) {
  const [step, setStep] = useState(1) // 1=details 2=otp 3=payment+screenshot 4=done
  // Step 1–2
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState(null)
  const [otp, setOtp] = useState('')
  const [otpError, setOtpError] = useState(null)
  const [sendingOtp, setSendingOtp] = useState(false)
  const [sendOtpError, setSendOtpError] = useState(null)
  const [verifying, setVerifying] = useState(false)
  const [verifyError, setVerifyError] = useState(null)
  // Step 3
  const [orderId, setOrderId] = useState(null)
  const [orderNumber, setOrderNumber] = useState(null)
  const [screenshot, setScreenshot] = useState(null)
  const [preview, setPreview] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState(null)
  const fileRef = useRef()

  function validatePhone(value) {
    const digits = value.replace(/[\s\-\+]/g, '')
    if (digits.length !== 10) return 'Enter a valid 10-digit mobile number'
    if (!/^[6-9]\d{9}$/.test(digits)) return 'Enter a valid Indian mobile number'
    return null
  }

  async function handleSendOtp(e) {
    e.preventDefault()
    const err = validatePhone(phone)
    if (err) { setPhoneError(err); return }
    setSendingOtp(true)
    setSendOtpError(null)
    try {
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phone.trim() }),
      })
      if (!res.ok) throw new Error()
      setStep(2)
    } catch {
      setSendOtpError('Could not send OTP. Please try again.')
    } finally {
      setSendingOtp(false)
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault()
    setOtpError(null)
    setVerifying(true)
    setVerifyError(null)
    // Verify OTP
    try {
      const verifyRes = await fetch('/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phone.trim(), otp: otp.trim() }),
      })
      if (!verifyRes.ok) {
        const data = await verifyRes.json().catch(() => ({}))
        setOtpError(data?.detail?.message || 'Incorrect OTP. Please try again.')
        setVerifying(false)
        return
      }
    } catch {
      setOtpError('Could not verify OTP. Please try again.')
      setVerifying(false)
      return
    }
    // Place order
    try {
      const res = await fetch('/api/place-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          items: cart.map(item => ({
            productId: item.productId,
            name: item.name,
            price: item.price,
            type: item.type,
            qty: item.qty,
            case_to_piece_qty: item.case_to_piece_qty || null,
            thumbnail: item.thumbnail || null,
          })),
          total_amount: grandTotal,
          total_pieces: totalPieces,
        }),
      })
      if (!res.ok) throw new Error()
      const order = await res.json()
      setOrderId(order.id)
      setOrderNumber(order.order_number)
      setStep(3)
    } catch {
      setVerifyError('Could not place order. Please try again.')
    } finally {
      setVerifying(false)
    }
  }

  function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    setScreenshot(file)
    setPreview(URL.createObjectURL(file))
    setUploadError(null)
  }

  async function handleUploadScreenshot(e) {
    e.preventDefault()
    if (!screenshot) return
    setUploading(true)
    setUploadError(null)
    const form = new FormData()
    form.append('screenshot', screenshot)
    try {
      const res = await fetch(`/api/order/${orderId}/payment-screenshot`, {
        method: 'POST',
        body: form,
      })
      if (!res.ok) throw new Error()
      onSuccess()
      setStep(4)
    } catch {
      setUploadError('Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  // Prevent accidental close on step 3
  function handleBackdropClick() {
    if (step === 3) return
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
      <div className="absolute inset-0 bg-[#0f0e1a]/50 backdrop-blur-sm animate-backdrop-in" onClick={handleBackdropClick} />
      <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[calc(100vw-2rem)] sm:max-w-md max-h-[90vh] overflow-y-auto border border-gray-200 animate-modal-in">

        {/* Step indicator */}
        {step < 4 && (
          <div className="flex items-center gap-1 px-6 pt-5 pb-0">
            {[1,2,3].map(s => (
              <div key={s} className={`h-1 flex-1 rounded-full transition-colors ${s <= step ? 'bg-indigo-600' : 'bg-gray-100'}`} />
            ))}
          </div>
        )}

        <div className="p-6">
          {step !== 4 && (
            <button onClick={step === 3 ? null : onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 text-lg">
              {step !== 3 && '✕'}
            </button>
          )}

          {/* ── Step 1: Details ── */}
          {step === 1 && (
            <>
              <h2 className="text-gray-900 font-bold text-lg mb-1 font-serif">Confirm Your Order</h2>
              <p className="text-gray-500 text-sm mb-5">
                {cart.length} item{cart.length !== 1 ? 's' : ''} · {totalPieces.toLocaleString('en-IN')} copies · ₹{grandTotal.toLocaleString('en-IN')}
              </p>
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => { setPhone(e.target.value); setPhoneError(null) }}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    required
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${phoneError ? 'border-red-400' : 'border-gray-200'}`}
                  />
                  {phoneError
                    ? <p className="text-red-500 text-xs mt-1">{phoneError}</p>
                    : <p className="text-gray-400 text-xs mt-1">Must be active on WhatsApp — OTP will be sent here</p>
                  }
                </div>
                {sendOtpError && <p className="text-red-500 text-sm">{sendOtpError}</p>}
                <button
                  type="submit"
                  disabled={!name.trim() || !phone.trim() || sendingOtp}
                  className="w-full bg-[#1e1b4b] hover:bg-[#312e81] disabled:bg-gray-300 text-white font-semibold py-3 rounded-xl transition-colors text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  {sendingOtp ? <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Send OTP'}
                </button>
              </form>
            </>
          )}

          {/* ── Step 2: OTP ── */}
          {step === 2 && (
            <>
              <button onClick={() => { setStep(1); setOtp(''); setOtpError(null) }} className="flex items-center gap-1 text-gray-400 hover:text-gray-600 text-sm mb-4">← Back</button>
              <h2 className="text-gray-900 font-bold text-lg mb-1 font-serif">Verify Your Phone</h2>
              <p className="text-gray-500 text-sm mb-5">OTP sent to <span className="font-medium text-gray-700">{phone}</span></p>
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">OTP</label>
                  <input
                    type="text"
                    value={otp}
                    onChange={e => { setOtp(e.target.value); setOtpError(null) }}
                    placeholder="Enter 6-digit OTP"
                    maxLength={6}
                    required
                    autoFocus
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm text-gray-900 tracking-widest text-center font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 ${otpError ? 'border-red-400' : 'border-gray-200'}`}
                  />
                  {otpError && <p className="text-red-500 text-xs mt-1">{otpError}</p>}
                </div>
                {verifyError && <p className="text-red-500 text-sm">{verifyError}</p>}
                <button
                  type="submit"
                  disabled={verifying || otp.length !== 6}
                  className="w-full bg-[#1e1b4b] hover:bg-[#312e81] disabled:bg-gray-300 text-white font-semibold py-3 rounded-xl transition-colors text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  {verifying ? <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Verify & Continue'}
                </button>
              </form>
            </>
          )}

          {/* ── Step 3: Payment + Screenshot ── */}
          {step === 3 && (
            <>
              <h2 className="text-gray-900 font-bold text-lg mb-1 font-serif">Complete Payment</h2>
              <p className="text-gray-500 text-sm mb-4">
                Pay <span className="font-bold text-gray-900 font-serif">₹{grandTotal.toLocaleString('en-IN')}</span> via UPI, then upload your screenshot below.
              </p>

              {/* UPI details */}
              <div className="bg-[#faf7f2] border border-amber-100 rounded-2xl p-4 mb-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mb-0.5">UPI ID</p>
                    <p className="text-gray-900 font-medium text-sm font-mono tracking-tight">{UPI_ID}</p>
                  </div>
                  <button
                    onClick={() => navigator.clipboard?.writeText(UPI_ID)}
                    className="text-indigo-600 text-xs font-bold border border-indigo-100 bg-white px-2.5 py-1 rounded-lg hover:bg-indigo-50 transition-colors"
                  >Copy</button>
                </div>
                <div className="flex items-center justify-between border-t border-amber-50 pt-3">
                  <div>
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mb-0.5">Phone / GPay</p>
                    <p className="text-gray-900 font-medium text-sm">{STORE_PHONE}</p>
                  </div>
                  <button
                    onClick={() => navigator.clipboard?.writeText(STORE_PHONE.replace(/\s/g, ''))}
                    className="text-indigo-600 text-xs font-bold border border-indigo-100 bg-white px-2.5 py-1 rounded-lg hover:bg-indigo-50 transition-colors"
                  >Copy</button>
                </div>
              </div>

              {/* Screenshot upload */}
              <form onSubmit={handleUploadScreenshot} className="space-y-3">
                <p className="text-gray-700 text-sm font-medium">Upload Payment Screenshot <span className="text-red-500">*</span></p>
                <div
                  onClick={() => fileRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-colors ${
                    preview ? 'border-indigo-300 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                  }`}
                >
                  {preview ? (
                    <div className="flex flex-col items-center gap-2">
                      <img src={preview} alt="preview" className="max-h-32 rounded-lg object-contain" />
                      <p className="text-indigo-600 text-xs font-medium">Tap to change</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5 text-gray-400">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                      </svg>
                      <p className="text-sm font-medium text-gray-600">Tap to upload screenshot</p>
                      <p className="text-xs">PNG, JPG supported</p>
                    </div>
                  )}
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </div>
                {uploadError && <p className="text-red-500 text-sm">{uploadError}</p>}
                <button
                  type="submit"
                  disabled={!screenshot || uploading}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-3.5 rounded-xl transition-colors text-sm flex items-center justify-center gap-2 shadow-md"
                >
                  {uploading ? (
                    <><span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Uploading…</>
                  ) : '✓ Submit & Confirm Order'}
                </button>
                <p className="text-center text-xs text-gray-400">Your order will be confirmed after payment verification</p>
              </form>
            </>
          )}

          {/* ── Step 4: Success ── */}
          {step === 4 && (
            <div className="text-center py-4">
              <div className="text-5xl mb-3">✅</div>
              <h2 className="text-gray-900 font-bold text-xl mb-1 font-serif">Order Confirmed!</h2>
              <p className="text-gray-500 text-sm mb-5">Payment screenshot received. We'll verify and confirm shortly.</p>
              <div className="bg-[#faf7f2] border border-indigo-100 rounded-2xl px-4 py-4 mb-4">
                <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mb-1">Your Order Number</p>
                <p className="text-gray-900 font-bold text-3xl tracking-widest font-serif">#{orderNumber}</p>
              </div>
              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-4 text-left mb-5">
                <p className="text-indigo-800 font-bold text-xs mb-1">🏪 Picking up from store?</p>
                <p className="text-indigo-700 text-xs leading-relaxed">
                  Mention Order <span className="font-semibold">#{orderNumber}</span> and your <span className="font-semibold">WhatsApp number</span> at the counter.
                </p>
                <a href={`tel:${STORE_PHONE.replace(/\s/g, '')}`} className="inline-block mt-2 text-indigo-800 text-xs font-bold underline underline-offset-2">
                  📞 {STORE_PHONE}
                </a>
              </div>
              <button onClick={onClose} className="w-full bg-[#1e1b4b] hover:bg-[#312e81] text-white font-bold py-3.5 rounded-xl text-sm transition-colors shadow-lg">
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function CartPage() {
  const { cart, setQty, removeProduct, clearCart } = useCart()
  const [showModal, setShowModal] = useState(false)

  // Group cart items by product
  const groupedProducts = Object.values(
    cart.reduce((acc, item) => {
      if (!acc[item.productId]) {
        acc[item.productId] = {
          productId: item.productId,
          name: item.name,
          thumbnail: item.thumbnail,
          price: item.price,
          items: [],
        }
      }
      acc[item.productId].items.push(item)
      return acc
    }, {})
  )

  const grandTotal = cart.reduce((sum, item) => {
    if (item.type === 'cases' && item.case_to_piece_qty) {
      return sum + (item.price * item.case_to_piece_qty * item.qty)
    }
    return sum + (item.price * item.qty)
  }, 0)

  const totalPieces = cart.reduce((sum, item) => {
    if (item.type === 'cases' && item.case_to_piece_qty) {
      return sum + (item.case_to_piece_qty * item.qty)
    }
    return sum + item.qty
  }, 0)

  function handleOrderSuccess() {
    clearCart()
  }

  return (
    <div className="min-h-screen bg-[#faf7f2] font-sans">
      {showModal && (
        <PlaceOrderModal
          grandTotal={grandTotal}
          totalPieces={totalPieces}
          cart={cart}
          onClose={() => setShowModal(false)}
          onSuccess={handleOrderSuccess}
        />
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-serif">My Cart</h1>
            <p className="text-gray-500 text-sm mt-1">
              {cart.length === 0
                ? 'Your cart is empty.'
                : `${groupedProducts.length} product${groupedProducts.length !== 1 ? 's' : ''} · ${totalPieces.toLocaleString('en-IN')} total copies`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/products"
              className="bg-[#1e1b4b] hover:bg-[#312e81] text-white font-bold px-5 py-2.5 rounded-xl transition-all text-sm shadow-md hover:scale-105"
            >
              + Add More Books
            </Link>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-sm font-bold text-red-500 hover:text-red-700 border border-red-100 hover:border-red-200 px-4 py-2.5 rounded-xl transition-colors bg-red-50/30"
              >
                Clear Cart
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {cart.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <div className="text-6xl mb-6">🛒</div>
            <h3 className="text-gray-900 font-bold text-2xl mb-2 font-serif">Your cart is empty</h3>
            <p className="text-gray-500 text-base mb-10 max-w-xs mx-auto">Explore our collection and find your next favorite book.</p>
            <Link to="/products" className="bg-[#1e1b4b] hover:bg-[#312e81] text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-xl hover:scale-105 inline-block">
              Browse Bookshelf
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {groupedProducts.map(group => (
                <CartItem
                  key={group.productId}
                  group={group}
                  onSetQty={setQty}
                  onRemoveProduct={removeProduct}
                />
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-3xl p-6 sticky top-24 shadow-sm">
                <h2 className="text-gray-900 font-bold text-lg mb-6 font-serif">Price Breakdown</h2>

                <div className="space-y-4 mb-6">
                  {groupedProducts.map(group => {
                    const piecesItem = group.items.find(i => i.type === 'pieces')
                    const casesItem = group.items.find(i => i.type === 'cases')
                    const piecesTotal = piecesItem ? group.price * piecesItem.qty : 0
                    const casePcs = (piecesItem || casesItem)?.case_to_piece_qty || 1
                    const casesTotal = casesItem ? group.price * casePcs * casesItem.qty : 0

                    return (
                      <div key={group.productId} className="text-sm border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                        <span className="text-gray-800 font-bold font-serif line-clamp-1 mb-1">{group.name}</span>
                        <div className="space-y-1 pl-3">
                          {piecesItem && (
                            <div className="flex justify-between text-xs text-gray-500 italic">
                              <span>{piecesItem.qty} cop{piecesItem.qty !== 1 ? 'ies' : 'y'}</span>
                              <span className="font-bold text-gray-700">₹{piecesTotal.toLocaleString('en-IN')}</span>
                            </div>
                          )}
                          {casesItem && (
                            <div className="flex justify-between text-xs text-gray-500 italic">
                              <span>{casesItem.qty} case{casesItem.qty !== 1 ? 's' : ''} ({casesItem.qty * casePcs} pcs)</span>
                              <span className="font-bold text-gray-700">₹{casesTotal.toLocaleString('en-IN')}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="border-t border-gray-100 pt-5 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Total copies</span>
                    <span className="text-gray-900 font-bold font-serif">{totalPieces.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-50">
                    <span className="text-gray-900 font-serif">Grand Total</span>
                    <span className="text-indigo-700 font-serif">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="mt-8 pt-2 space-y-4">
                  <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center justify-center gap-2 bg-[#1e1b4b] hover:bg-[#312e81] text-white font-bold py-4 rounded-2xl transition-all text-sm w-full shadow-xl hover:scale-[1.02] active:scale-100"
                  >
                    📦 Place Secure Order
                  </button>
                  <Link
                    to="/products"
                    className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-bold py-3.5 rounded-2xl transition-colors text-sm w-full border border-gray-200 shadow-sm"
                  >
                    + Add More Books
                  </Link>
                  <div className="text-center pt-2">
                    <Link
                      to="/contact"
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors uppercase tracking-widest"
                    >
                      Inquiry for Bulk
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
