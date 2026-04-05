import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { productsApi } from '../../api/products'
import type { Product, Review } from '../../types'
import type { AppDispatch, RootState } from '../../store'
import { addToCart } from '../../store/slices/cartSlice'
import api from '../../api/axios'

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const { isAuthenticated } = useSelector((state: RootState) => state.auth)

  const [product, setProduct] = useState<Product | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [adding, setAdding] = useState(false)
  const [added, setAdded] = useState(false)

  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', body: '' })
  const [submittingReview, setSubmittingReview] = useState(false)
  const [reviewError, setReviewError] = useState<string | null>(null)

  useEffect(() => {
    const fetch = async () => {
      try {
        const [productRes, reviewsRes] = await Promise.all([
          productsApi.detail(slug!),
          api.get(`/reviews/${slug}/`)
        ])
        setProduct(productRes.data)
        setReviews(reviewsRes.data.reviews || [])
      } catch {
        navigate('/')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [slug])

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    setAdding(true)
    await dispatch(addToCart({ product_id: product!.id, quantity }))
    setAdding(false)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated) { navigate('/login'); return }
    setSubmittingReview(true)
    setReviewError(null)
    try {
      const res = await api.post(`/reviews/${slug}/`, reviewForm)
      setReviews([res.data, ...reviews])
      setReviewForm({ rating: 5, title: '', body: '' })
    } catch (err: any) {
      setReviewError(err.response?.data?.detail || 'Failed to submit review')
    } finally {
      setSubmittingReview(false)
    }
  }

  if (loading) return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 dark:border-[#7eb8f7]"></div>
    </div>
  )

  if (!product) return null

  return (
    <div className="p-6 max-w-5xl mx-auto">

      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-gray-500 dark:text-[#8892a4] hover:text-gray-900 dark:hover:text-[#c8d3e6] mb-6 transition"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
        </svg>
        Back
      </button>

      {/* Product */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">

        {/* Image */}
        <div className="bg-gray-50 dark:bg-[#1e2535] rounded-2xl h-80 flex items-center justify-center border border-gray-200 dark:border-[#1e2535]">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-2xl" />
          ) : (
            <svg className="w-20 h-20 text-blue-300 dark:text-[#7eb8f7]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-xs text-gray-400 dark:text-[#4a5568] uppercase tracking-wide mb-2">
            {product.category?.name}
          </p>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-[#c8d3e6] mb-3">
            {product.name}
          </h1>

          {/* Rating */}
          {product.average_rating && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1,2,3,4,5].map(star => (
                  <span key={star} className={star <= Math.round(product.average_rating!) ? 'text-amber-400' : 'text-gray-300'}>★</span>
                ))}
              </div>
              <span className="text-sm text-gray-500 dark:text-[#8892a4]">
                {product.average_rating} ({product.review_count} reviews)
              </span>
            </div>
          )}

          <p className="text-3xl font-bold text-blue-500 dark:text-[#7eb8f7] mb-4">
            ${Number(product.price).toFixed(2)}
          </p>

          <p className="text-sm text-gray-600 dark:text-[#8892a4] mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Stock */}
          <p className={`text-sm font-medium mb-4 ${product.in_stock ? 'text-green-500' : 'text-red-500'}`}>
            {product.in_stock ? `In stock (${product.stock} available)` : 'Out of stock'}
          </p>

          {/* Quantity */}
          {product.in_stock && (
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm text-gray-600 dark:text-[#8892a4]">Quantity:</span>
              <div className="flex items-center border border-gray-200 dark:border-[#1e2535] rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-gray-600 dark:text-[#8892a4] hover:bg-gray-100 dark:hover:bg-[#1e2535] transition"
                >-</button>
                <span className="px-4 py-2 text-sm font-medium text-gray-900 dark:text-[#c8d3e6] border-x border-gray-200 dark:border-[#1e2535]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-3 py-2 text-gray-600 dark:text-[#8892a4] hover:bg-gray-100 dark:hover:bg-[#1e2535] transition"
                >+</button>
              </div>
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            disabled={!product.in_stock || adding}
            className="w-full bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] font-semibold py-3 rounded-xl hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {adding ? 'Adding...' : added ? 'Added to cart!' : !product.in_stock ? 'Out of stock' : 'Add to cart'}
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-[#c8d3e6] mb-6">
          Reviews ({reviews.length})
        </h2>

        {/* Write review */}
        {isAuthenticated && (
          <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6 mb-6">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6] mb-4">Write a review</h3>

            {reviewError && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-lg px-4 py-3 mb-4">
                {reviewError}
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 dark:text-[#8892a4] mb-1">Rating</label>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                      className={`text-2xl transition ${star <= reviewForm.rating ? 'text-amber-400' : 'text-gray-300 dark:text-[#1e2535]'}`}
                    >★</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-[#8892a4] mb-1">Title</label>
                <input
                  type="text"
                  value={reviewForm.title}
                  onChange={e => setReviewForm({ ...reviewForm, title: e.target.value })}
                  placeholder="Summary of your review"
                  required
                  className="w-full bg-gray-50 dark:bg-[#0f1117] border border-gray-200 dark:border-[#1e2535] rounded-lg px-4 py-2.5 text-sm text-gray-900 dark:text-[#c8d3e6] focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 dark:text-[#8892a4] mb-1">Review</label>
                <textarea
                  value={reviewForm.body}
                  onChange={e => setReviewForm({ ...reviewForm, body: e.target.value })}
                  placeholder="Share your experience..."
                  required
                  rows={3}
                  className="w-full bg-gray-50 dark:bg-[#0f1117] border border-gray-200 dark:border-[#1e2535] rounded-lg px-4 py-2.5 text-sm text-gray-900 dark:text-[#c8d3e6] focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={submittingReview}
                className="bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-600 transition disabled:opacity-50"
              >
                {submittingReview ? 'Submitting...' : 'Submit review'}
              </button>
            </form>
          </div>
        )}

        {/* Reviews list */}
        {reviews.length === 0 ? (
          <p className="text-gray-400 dark:text-[#4a5568] text-sm">No reviews yet — be the first!</p>
        ) : (
          <div className="space-y-4">
            {reviews.map(review => (
              <div key={review.id} className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6]">{review.user_name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex">
                        {[1,2,3,4,5].map(star => (
                          <span key={star} className={`text-sm ${star <= review.rating ? 'text-amber-400' : 'text-gray-300'}`}>★</span>
                        ))}
                      </div>
                      {review.is_verified_purchase && (
                        <span className="text-xs text-green-500 font-medium">Verified purchase</span>
                      )}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 dark:text-[#4a5568]">
                    {new Date(review.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-800 dark:text-[#c8d3e6] mb-1">{review.title}</p>
                <p className="text-sm text-gray-600 dark:text-[#8892a4]">{review.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}