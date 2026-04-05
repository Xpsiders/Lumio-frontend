import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store'
import api from '../../api/axios'

interface Stats {
  store: string
  revenue: { total: number; this_month: number; this_week: number }
  orders: { total: number; this_month: number; this_week: number }
  products: {
    total: number
    active: number
    low_stock: { name: string; stock: number; slug: string }[]
    best_sellers: { name: string; total_sold: number; price: number }[]
  }
}

export default function SellerDashboardPage() {
  const { user } = useSelector((state: RootState) => state.auth)
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get('/stores/dashboard/stats/')
        setStats(res.data)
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
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-[#c8d3e6]">
            {stats?.store || 'Your store'}
          </h1>
          <p className="text-sm text-gray-500 dark:text-[#8892a4]">Welcome back, {user?.first_name}!</p>
        </div>
        <Link
          to="/seller/products/create"
          className="bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-600 transition"
        >
          + Add product
        </Link>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total revenue', value: `$${Number(stats?.revenue.total || 0).toFixed(2)}` },
          { label: 'This month', value: `$${Number(stats?.revenue.this_month || 0).toFixed(2)}` },
          { label: 'Total orders', value: stats?.orders.total || 0 },
          { label: 'Active products', value: stats?.products.active || 0 },
        ].map(card => (
          <div key={card.label} className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-5">
            <p className="text-xs text-gray-400 dark:text-[#4a5568] mb-1">{card.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-[#c8d3e6]">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Best sellers */}
        <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6] mb-4">Best sellers</h2>
          {stats?.products.best_sellers.length === 0 ? (
            <p className="text-sm text-gray-400 dark:text-[#4a5568]">No sales yet</p>
          ) : (
            <div className="space-y-3">
              {stats?.products.best_sellers.map((p, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-400 dark:text-[#4a5568] w-5">#{i + 1}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-[#c8d3e6]">{p.name}</p>
                      <p className="text-xs text-gray-400 dark:text-[#4a5568]">${Number(p.price).toFixed(2)}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-blue-500 dark:text-[#7eb8f7]">
                    {p.total_sold || 0} sold
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low stock */}
        <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6] mb-4">Low stock alerts</h2>
          {stats?.products.low_stock.length === 0 ? (
            <p className="text-sm text-gray-400 dark:text-[#4a5568]">All products are well stocked</p>
          ) : (
            <div className="space-y-3">
              {stats?.products.low_stock.map((p, i) => (
                <div key={i} className="flex items-center justify-between">
                  <p className="text-sm text-gray-900 dark:text-[#c8d3e6]">{p.name}</p>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    p.stock === 0
                      ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                      : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                  }`}>
                    {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}