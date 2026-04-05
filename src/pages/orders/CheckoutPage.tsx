import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store'
import { ordersApi } from '../../api/orders'
import { fetchCart } from '../../store/slices/cartSlice'
import api from '../../api/axios'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const { cart } = useSelector((state: RootState) => state.cart)
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      // create order
      const orderRes = await ordersApi.create(address)
      const order = orderRes.data

      // initialize Paystack payment
      const payRes = await api.post('/payments/initialize/', { order_id: order.id })
      dispatch(fetchCart())

      // redirect to Paystack checkout
      window.location.href = payRes.data.authorization_url
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Checkout failed')
    } finally {
      setLoading(false)
    }
  }

  if (!cart || cart.items.length === 0) {
    navigate('/')
    return null
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-[#c8d3e6] mb-6">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Form */}
        <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6] mb-4">Shipping details</h2>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-lg px-4 py-3 mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleCheckout} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c8d3e6] mb-1.5">
                Shipping address
              </label>
              <textarea
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Enter your full shipping address..."
                required
                rows={4}
                className="w-full bg-gray-50 dark:bg-[#0f1117] border border-gray-200 dark:border-[#1e2535] rounded-lg px-4 py-2.5 text-sm text-gray-900 dark:text-[#c8d3e6] focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] font-semibold py-3 rounded-xl hover:bg-blue-600 transition disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Pay with Paystack'}
            </button>
          </form>
        </div>

        {/* Order summary */}
        <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6] mb-4">
            Order summary ({cart.item_count} items)
          </h2>

          <div className="space-y-3 mb-4">
            {cart.items.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-[#8892a4] line-clamp-1 flex-1 mr-2">
                  {item.product.name} × {item.quantity}
                </span>
                <span className="text-gray-900 dark:text-[#c8d3e6] font-medium flex-shrink-0">
                  ${Number(item.subtotal).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 dark:border-[#1e2535] pt-4">
            <div className="flex justify-between font-bold text-gray-900 dark:text-[#c8d3e6]">
              <span>Total</span>
              <span className="text-blue-500 dark:text-[#7eb8f7]">${Number(cart.total).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}