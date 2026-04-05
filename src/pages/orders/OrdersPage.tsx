import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ordersApi } from '../../api/orders'
import type { Order } from '../../types'

const statusColors: Record<string, string> = {
  pending: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
  confirmed: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  shipped: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
  delivered: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await ordersApi.list()
        setOrders(res.data)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  if (loading) return (
    <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 dark:border-[#7eb8f7]"></div>
    </div>
  )

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-[#c8d3e6] mb-6">My orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-16 h-16 text-gray-300 dark:text-[#1e2535] mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
          </svg>
          <h2 className="text-xl font-bold text-gray-900 dark:text-[#c8d3e6] mb-2">No orders yet</h2>
          <p className="text-gray-500 dark:text-[#8892a4] mb-6">Start shopping to see your orders here</p>
          <Link to="/" className="bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] px-6 py-3 rounded-xl font-semibold hover:bg-blue-600 transition">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <Link
              key={order.id}
              to={`/orders/${order.id}`}
              className="block bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-5 hover:border-blue-400 dark:hover:border-[#7eb8f7] transition"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6]">
                    Order #{order.id.slice(0, 8).toUpperCase()}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-[#4a5568] mt-0.5">
                    {new Date(order.created_at).toLocaleDateString()}
                  </p>
                </div>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${statusColors[order.status]}`}>
                  {order.status}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-500 dark:text-[#8892a4]">
                  {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                </p>
                <p className="text-sm font-bold text-blue-500 dark:text-[#7eb8f7]">
                  ${Number(order.total_price).toFixed(2)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}