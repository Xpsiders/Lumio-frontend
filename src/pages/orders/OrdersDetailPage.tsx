import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ordersApi } from '../../api/orders'
import type { Order } from '../../types'
import api from '../../api/axios'

const statusColors: Record<string, string> = {
  pending: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
  confirmed: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  shipped: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
  delivered: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
}

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(false)
  const [paymentLoading, setPaymentLoading] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await ordersApi.detail(id!)
        setOrder(res.data)
      } catch {
        navigate('/orders')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  const handleCancel = async () => {
    if (!confirm('Are you sure you want to cancel this order?')) return
    setCancelling(true)
    try {
      const res = await ordersApi.cancel(id!)
      setOrder(res.data)
    } finally {
      setCancelling(false)
    }
  }

  const handlePayment = async () => {
    setPaymentLoading(true)
    try {
      const res = await api.post('/payments/initialize/', { order_id: id })
      window.location.href = res.data.authorization_url
    } catch {
      alert('Payment initialization failed')
    } finally {
      setPaymentLoading(false)
    }
  }

  if (loading) return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 dark:border-[#7eb8f7]"></div>
    </div>
  )

  if (!order) return null

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button
        onClick={() => navigate('/orders')}
        className="flex items-center gap-2 text-sm text-gray-500 dark:text-[#8892a4] hover:text-gray-900 dark:hover:text-[#c8d3e6] mb-6 transition"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
        </svg>
        Back to orders
      </button>

      {/* Header */}
      <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6 mb-4">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-[#c8d3e6]">
              Order #{order.id.slice(0, 8).toUpperCase()}
            </h1>
            <p className="text-sm text-gray-400 dark:text-[#4a5568] mt-1">
              Placed on {new Date(order.created_at).toLocaleDateString()}
            </p>
          </div>
          <span className={`text-xs font-semibold px-3 py-1.5 rounded-full capitalize ${statusColors[order.status]}`}>
            {order.status}
          </span>
        </div>

        <div className="border-t border-gray-200 dark:border-[#1e2535] pt-4">
          <p className="text-xs text-gray-400 dark:text-[#4a5568] mb-1">Shipping address</p>
          <p className="text-sm text-gray-700 dark:text-[#c8d3e6]">{order.shipping_address}</p>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6 mb-4">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6] mb-4">
          Items ({order.items.length})
        </h2>
        <div className="space-y-3">
          {order.items.map(item => (
            <div key={item.id} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-[#1e2535] last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-[#c8d3e6]">{item.product_name}</p>
                <p className="text-xs text-gray-400 dark:text-[#4a5568]">
                  ${Number(item.product_price).toFixed(2)} × {item.quantity}
                </p>
              </div>
              <p className="text-sm font-bold text-blue-500 dark:text-[#7eb8f7]">
                ${Number(item.subtotal).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 dark:border-[#1e2535] pt-4 mt-2 flex justify-between font-bold text-gray-900 dark:text-[#c8d3e6]">
          <span>Total</span>
          <span className="text-blue-500 dark:text-[#7eb8f7]">${Number(order.total_price).toFixed(2)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        {order.status === 'pending' && (
          <>
            <button
              onClick={handlePayment}
              disabled={paymentLoading}
              className="flex-1 bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] font-semibold py-3 rounded-xl hover:bg-blue-600 transition disabled:opacity-50"
            >
              {paymentLoading ? 'Loading...' : 'Pay now'}
            </button>
            <button
              onClick={handleCancel}
              disabled={cancelling}
              className="flex-1 bg-red-50 dark:bg-red-900/20 text-red-500 font-semibold py-3 rounded-xl hover:bg-red-100 transition disabled:opacity-50"
            >
              {cancelling ? 'Cancelling...' : 'Cancel order'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}