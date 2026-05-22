import { useState, useEffect, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const TABS = ['Overview', 'Book Details', 'Shipping & Policy']

function WishlistToast({ visible, saved }) {
  if (!visible) return null
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 animate-scale-in">
      {saved ? (
        <><svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 24 24"><path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" /></svg> Added to Wishlist</>
      ) : (
        <><svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg> Removed from Wishlist</>
      )}
    </div>
  )
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState('')

  const [activeTab, setActiveTab] = useState('Overview')
  const [selectedImg, setSelectedImg] = useState(0)
  const [wishlisted, setWishlisted] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)

  const { addToCart } = useCart()
  const [cartQty, setCartQty] = useState(1)
  const [caseQty, setCaseQty] = useState(1)
  const [orderMode, setOrderMode] = useState('pieces')
  const [cartAdded, setCartAdded] = useState(false)

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true)
      setFetchError('')
      try {
        const res = await fetch(`/api/get-product/${id}`)
        if (res.status === 404) throw new Error('Product not found')
        if (!res.ok) throw new Error('Failed to load product')
        const data = await res.json()
        setProduct(data)
        setSelectedImg(0)
        const ot = data.order_type || 'pieces'
        setOrderMode(ot === 'cases' ? 'cases' : 'pieces')
      } catch (err) {
        setFetchError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const toggleWishlist = useCallback(() => {
    const next = !wishlisted
    setWishlisted(next)
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 2500)
  }, [wishlisted])

  // ── Loading skeleton ──────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf7f2]">
        <div className="bg-white border-b border-gray-200 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="h-4 skeleton w-64" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-4">
              <div className="h-80 skeleton rounded-2xl" />
              <div className="flex gap-3">
                {[1, 2, 3].map(i => <div key={i} className="w-16 h-16 skeleton rounded-lg" />)}
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-4 skeleton w-24" />
              <div className="h-8 skeleton w-3/4" />
              <div className="h-4 skeleton w-full" />
              <div className="h-10 skeleton w-1/3" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Error state ───────────────────────────────────────────────────────────
  if (fetchError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">⚠️</div>
          <h2 className="text-gray-900 font-bold text-xl mb-2">{fetchError}</h2>
          <Link to="/products" className="text-blue-600 hover:underline text-sm">← Back to catalog</Link>
        </div>
      </div>
    )
  }

  if (!product) return null

  const images = product.media?.length > 0
    ? product.media.map(m => m.url)
    : []

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <WishlistToast visible={toastVisible} saved={wishlisted} />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-indigo-600 transition-colors">Bhagwati Book Centre</Link>
            <span aria-hidden="true">›</span>
            <Link to="/products" className="hover:text-indigo-600 transition-colors">Products</Link>
            <span aria-hidden="true">›</span>
            <span className="text-gray-900 font-medium" aria-current="page">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Product top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 mb-12">
          {/* Image Gallery */}
          <div>
            <div className="rounded-2xl overflow-hidden bg-gray-100 h-56 sm:h-72 md:h-96 mb-4 flex items-center justify-center shadow-sm">
              {images.length > 0 ? (
                <img
                  src={images[selectedImg]}
                  alt={`${product.name} — view ${selectedImg + 1}`}
                  className="w-full h-full object-cover transition-opacity duration-200"
                  key={selectedImg}
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-gray-300">
                  <svg className="w-20 h-20 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                  </svg>
                  <span className="text-sm">No Image Available</span>
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-3" role="group" aria-label="Product image thumbnails">
                {images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(i)}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden border-2 transition-all duration-150 ${
                      i === selectedImg
                        ? 'border-indigo-600 ring-2 ring-indigo-200'
                        : 'border-gray-200 opacity-60 hover:opacity-100 hover:border-gray-400'
                    }`}
                    aria-label={`View image ${i + 1}`}
                    aria-pressed={i === selectedImg}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {product.category && (
              <span className="inline-flex items-center bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider">
                {product.category}
              </span>
            )}
            <h1 className="text-xl sm:text-3xl font-bold text-gray-900 mb-3 font-serif">{product.name}</h1>

            {product.description && (
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{product.description}</p>
            )}

            {/* Price */}
            <div className="mb-6 bg-gradient-to-r from-indigo-50 to-amber-50/50 rounded-2xl p-5 border border-indigo-100/50">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Price per piece</p>
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl sm:text-4xl font-bold price-highlight">₹{Number(product.price).toLocaleString('en-IN')}</span>
                {product.market_price && Number(product.market_price) > Number(product.price) && (
                  <span className="text-lg text-gray-400 line-through">₹{Number(product.market_price).toLocaleString('en-IN')}</span>
                )}
                {product.market_price && Number(product.market_price) > Number(product.price) && (
                  <span className="text-xs font-bold bg-green-500 text-white px-2.5 py-1 rounded-full shadow-sm discount-badge">
                    Save {Math.round((1 - product.price / product.market_price) * 100)}%
                  </span>
                )}
              </div>
              {product.market_price && Number(product.market_price) > Number(product.price) && (
                <p className="text-green-600 text-xs font-medium mt-2">
                  You save ₹{(Number(product.market_price) - Number(product.price)).toLocaleString('en-IN')} per piece
                </p>
              )}
            </div>

            {/* Badges */}
            <div className="flex gap-2 mb-5">
              {product.bestseller && (
                <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
                  ⭐ Bestseller
                </span>
              )}
              {product.eco_friendly && (
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                  🌿 Quality Paper
                </span>
              )}
            </div>

            {/* Add to Cart */}
            {(() => {
              const ot = product.order_type || 'pieces'
              const canPieces = ot === 'pieces' || ot === 'both'
              const canCases = ot === 'cases' || ot === 'both'
              const casePcs = product.case_to_piece_qty || 1

              function handleAddToCart() {
                addToCart(product, orderMode, orderMode === 'cases' ? caseQty : cartQty)
                setCartAdded(true)
                setTimeout(() => setCartAdded(false), 2000)
              }

              const activeQty = orderMode === 'cases' ? caseQty : cartQty
              const setActiveQty = orderMode === 'cases' ? setCaseQty : setCartQty
              const lineTotal = orderMode === 'cases'
                ? product.price * casePcs * caseQty
                : product.price * cartQty

              return (
                <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6 shadow-sm">
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">Purchase</p>

                  {/* Order mode toggle */}
                  {canPieces && canCases && (
                    <div className="flex rounded-xl border border-gray-200 overflow-hidden mb-4">
                      <button
                        onClick={() => setOrderMode('pieces')}
                        className={`flex-1 py-2.5 text-sm font-semibold transition-colors ${
                          orderMode === 'pieces'
                            ? 'bg-indigo-800 text-white'
                            : 'bg-white text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        Per Piece
                      </button>
                      <button
                        onClick={() => setOrderMode('cases')}
                        className={`flex-1 py-2.5 text-sm font-semibold transition-colors ${
                          orderMode === 'cases'
                            ? 'bg-indigo-800 text-white'
                            : 'bg-white text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        Per Case
                      </button>
                    </div>
                  )}

                  {orderMode === 'cases' && (
                    <p className="text-indigo-600 text-xs font-medium mb-3 bg-indigo-50 px-3 py-1.5 rounded-lg">
                      1 case = {casePcs} pieces &middot; ₹{(product.price * casePcs).toLocaleString('en-IN')}/case
                    </p>
                  )}

                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                      <button
                        onClick={() => setActiveQty(q => Math.max(1, q - 1))}
                        className="w-11 h-11 flex items-center justify-center text-gray-500 hover:bg-gray-100 font-bold text-lg"
                      >−</button>
                      <span className="w-11 text-center text-gray-900 text-sm font-bold">{activeQty}</span>
                      <button
                        onClick={() => setActiveQty(q => q + 1)}
                        className="w-11 h-11 flex items-center justify-center text-gray-500 hover:bg-gray-100 font-bold text-lg"
                      >+</button>
                    </div>
                    <button
                      onClick={handleAddToCart}
                      className={`flex-1 flex items-center justify-center gap-2 font-bold py-3 rounded-xl text-sm transition-all shadow-md ${
                        cartAdded
                          ? 'bg-green-100 text-green-700 border border-green-200'
                          : 'bg-[#1e1b4b] hover:bg-[#312e81] text-white'
                      }`}
                      id="add-to-cart-btn"
                    >
                      {cartAdded ? '✓ Added' : `+ Add ${orderMode === 'cases' ? 'Case' : ''} to Cart`}
                    </button>
                  </div>

                  <p className="text-gray-400 text-[11px] mt-3 italic">
                    Total: <span className="text-gray-700 font-bold not-italic">₹{lineTotal.toLocaleString('en-IN')}</span>
                    {orderMode === 'cases' && (
                      <span className="text-gray-400 not-italic"> ({activeQty * casePcs} pieces)</span>
                    )}
                  </p>
                </div>
              )
            })()}

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 mb-8">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-3.5 rounded-xl transition-all shadow-sm"
                id="send-bulk-inquiry-btn"
              >
                📦 Inquiry for Bulk Order
              </Link>
              <button
                onClick={toggleWishlist}
                className={`flex items-center justify-center gap-2 border font-medium py-3 rounded-xl transition-all ${
                  wishlisted
                    ? 'border-red-200 bg-red-50 text-red-600 hover:bg-red-100'
                    : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
                aria-pressed={wishlisted}
                id="wishlist-btn"
              >
                {wishlisted ? '❤️ Saved to Wishlist' : '🤍 Save to Wishlist'}
              </button>
            </div>

            {/* Key specs */}
            {product.brand && (
              <div className="text-sm border border-gray-100 rounded-xl overflow-hidden mb-6">
                {[
                  ['Publisher', product.brand],
                  ['Category', product.category],
                ].filter(([, v]) => v).map(([label, val], i) => (
                  <div key={label} className={`flex justify-between items-center px-4 py-3 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <span className="text-gray-500">{label}</span>
                    <span className="text-gray-900 font-semibold">{val}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: '✓', label: 'Authentic', desc: 'Publisher verified' },
                { icon: '📦', label: 'Safe Pack', desc: 'Damage-free' },
                { icon: '🏷️', label: 'Best Price', desc: 'Guaranteed' },
              ].map(b => (
                <div key={b.label} className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
                  <span className="text-lg">{b.icon}</span>
                  <p className="text-gray-900 text-[11px] font-bold mt-1">{b.label}</p>
                  <p className="text-gray-400 text-[9px]">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-gray-200 mb-10 overflow-hidden shadow-sm">
          <div className="flex border-b border-gray-200 overflow-x-auto" role="tablist">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                role="tab"
                aria-selected={activeTab === tab}
                className={`px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab
                    ? 'text-indigo-600 border-indigo-600 bg-indigo-50'
                    : 'text-gray-500 border-transparent hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="p-6" role="tabpanel">
            {activeTab === 'Overview' && (
              <div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {product.description || 'No description available for this product.'}
                </p>
              </div>
            )}
            {activeTab === 'Book Details' && (
              <div className="text-center py-10 text-gray-400">
                <div className="text-4xl mb-3">📖</div>
                <p className="text-sm">Additional book specifications coming soon.</p>
              </div>
            )}
            {activeTab === 'Shipping & Policy' && (
              <div className="text-sm text-gray-600 space-y-3">
                <p>📦 <strong>Shipping:</strong> All orders ship from Bathinda, Punjab within 1-2 business days.</p>
                <p>⚖️ <strong>Returns:</strong> We accept returns for damaged items within 7 days of delivery.</p>
                <p>🔒 <strong>Packaging:</strong> All items are packed in high-quality protective packaging to prevent damage during transit.</p>
              </div>
            )}
          </div>
        </div>

        {/* Back to catalog */}
        <div className="text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium text-sm transition-colors"
          >
            ← Back to Product Catalog
          </Link>
        </div>
      </div>
    </div>
  )
}
