import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../store'
import { fetchCart, removeFromCart, clearCart } from '../../store/slices/cartSlice'
import { cartApi } from '../../api/cart'

export default function CartPage() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const { cart, loading } = useSelector((state: RootState) => state.cart)

  useEffect(() => { dispatch(fetchCart()) }, [])

  const handleQuantityChange = async (item_id: string, quantity: number) => {
    if (quantity < 1) return
    await cartApi.update(item_id, quantity)
    dispatch(fetchCart())
  }

  const handleRemove = async (item_id: string) => {
    await dispatch(removeFromCart(item_id))
  }

  const handleClear = async () => {
    await dispatch(clearCart())
    dispatch(fetchCart())
  }

  if (loading) return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 dark:border-[#7eb8f7]"></div>
    </div>
  )

  if (!cart || cart.items.length === 0) return (
    <div className="p-6 max-w-3xl mx-auto text-center py-20">
      <svg className="w-16 h-16 text-gray-300 dark:text-[#1e2535] mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
      </svg>
      <h2 className="text-xl font-bold text-gray-900 dark:text-[#c8d3e6] mb-2">Your cart is empty</h2>
      <p className="text-gray-500 dark:text-[#8892a4] mb-6">Add some products to get started</p>
      <Link to="/" className="bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] px-6 py-3 rounded-xl font-semibold hover:bg-blue-600 transition">
        Browse products
      </Link>
    </div>
  )

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-[#c8d3e6]">
          Your cart ({cart.item_count} items)
        </h1>
        <button
          onClick={handleClear}
          className="text-sm text-red-500 hover:text-red-600 transition"
        >
          Clear cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map(item => (
            <div key={item.id} className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-4 flex gap-4">

              {/* Image */}
              <div className="w-20 h-20 bg-gray-50 dark:bg-[#1e2535] rounded-xl flex items-center justify-center flex-shrink-0">
                {item.product.image ? (
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <svg className="w-8 h-8 text-blue-300 dark:text-[#7eb8f7]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                )}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <Link to={`/products/${item.product.slug}`} className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6] hover:text-blue-500 dark:hover:text-[#7eb8f7] transition line-clamp-1">
                  {item.product.name}
                </Link>
                <p className="text-xs text-gray-400 dark:text-[#4a5568] mt-0.5">{item.product.category?.name}</p>
                <p className="text-sm font-bold text-blue-500 dark:text-[#7eb8f7] mt-1">
                  ${Number(item.product.price).toFixed(2)}
                </p>

                <div className="flex items-center justify-between mt-3">
                  {/* Quantity */}
                  <div className="flex items-center border border-gray-200 dark:border-[#1e2535] rounded-lg overflow-hidden">
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      className="px-2.5 py-1.5 text-gray-600 dark:text-[#8892a4] hover:bg-gray-100 dark:hover:bg-[#1e2535] transition text-sm"
                    >-</button>
                    <span className="px-3 py-1.5 text-sm font-medium text-gray-900 dark:text-[#c8d3e6] border-x border-gray-200 dark:border-[#1e2535]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      className="px-2.5 py-1.5 text-gray-600 dark:text-[#8892a4] hover:bg-gray-100 dark:hover:bg-[#1e2535] transition text-sm"
                    >+</button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-gray-900 dark:text-[#c8d3e6]">
                      ${Number(item.subtotal).toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-red-400 hover:text-red-600 transition"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6 sticky top-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-[#c8d3e6] mb-4">Order summary</h2>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm text-gray-600 dark:text-[#8892a4]">
                <span>Subtotal ({cart.item_count} items)</span>
                <span>${Number(cart.total).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 dark:text-[#8892a4]">
                <span>Shipping</span>
                <span className="text-green-500">Free</span>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-[#1e2535] pt-4 mb-6">
              <div className="flex justify-between font-bold text-gray-900 dark:text-[#c8d3e6]">
                <span>Total</span>
                <span className="text-blue-500 dark:text-[#7eb8f7]">${Number(cart.total).toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] font-semibold py-3 rounded-xl hover:bg-blue-600 transition"
            >
              Proceed to checkout
            </button>

            <Link to="/" className="block text-center text-sm text-gray-500 dark:text-[#8892a4] hover:text-gray-700 mt-3 transition">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}