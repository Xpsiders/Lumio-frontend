import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productsApi } from '../../api/products'
import type { Product } from '../../types'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../store'
import { addToCart } from '../../store/slices/cartSlice'

function ProductCard({ product }: { product: Product }) {
  const dispatch = useDispatch<AppDispatch>()
  const { isAuthenticated } = useSelector((state: RootState) => state.auth)
  const [adding, setAdding] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!isAuthenticated) {
      window.location.href = '/login'
      return
    }
    setAdding(true)
    await dispatch(addToCart({ product_id: product.id, quantity: 1 }))
    setAdding(false)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <Link to={`/products/${product.slug}`} className="group relative bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl overflow-hidden hover:border-blue-400 dark:hover:border-[#7eb8f7] transition-all duration-200 hover:-translate-y-1">

      {/* Image area */}
      <div className="relative h-48 bg-gray-50 dark:bg-[#1e2535] flex items-center justify-center overflow-hidden">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-16 h-16 rounded-xl bg-blue-100 dark:bg-[#1a2a3f] flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-400 dark:text-[#7eb8f7]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-2 p-4">
          <button
            onClick={handleAddToCart}
            disabled={adding || !product.in_stock}
            className="w-full bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] text-sm font-semibold py-2 rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
          >
            {adding ? 'Adding...' : added ? 'Added!' : !product.in_stock ? 'Out of stock' : 'Add to cart'}
          </button>
          <span className="text-white text-xs">Click to view details</span>
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1">
          {!product.in_stock && (
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
              Out of stock
            </span>
          )}
          {product.review_count === 0 && product.in_stock && (
            <span className="bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] text-xs px-2 py-0.5 rounded-full font-medium">
              New
            </span>
          )}
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <p className="text-xs text-gray-400 dark:text-[#4a5568] uppercase tracking-wide mb-1">
          {product.category?.name}
        </p>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6] mb-2 line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-base font-bold text-blue-500 dark:text-[#7eb8f7]">
            ${Number(product.price).toFixed(2)}
          </span>
          {product.average_rating && (
            <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-[#8892a4]">
              <span className="text-amber-400">★</span>
              {product.average_rating}
              <span>({product.review_count})</span>
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [ordering, setOrdering] = useState('-created_at')

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const response = await productsApi.list({
        search: search || undefined,
        min_price: minPrice ? Number(minPrice) : undefined,
        max_price: maxPrice ? Number(maxPrice) : undefined,
        ordering
      })
      setProducts(response.data)
    } catch {
      console.error('Failed to fetch products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [search, minPrice, maxPrice, ordering])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearch(searchInput)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">

      {/* Hero */}
      <div className="bg-blue-50 dark:bg-[#1a2a3f] rounded-2xl p-8 mb-8 border border-blue-100 dark:border-[#1e2535]">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-[#c8d3e6] mb-2">
          Welcome to <span className="text-blue-500 dark:text-[#7eb8f7]">Lumio</span>
        </h1>
        <p className="text-gray-500 dark:text-[#8892a4] mb-6">
          The best tech & gadgets marketplace. Shop from verified sellers.
        </p>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex gap-3">
          <input
            type="text"
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            placeholder="Search products..."
            className="flex-1 bg-white dark:bg-[#0f1117] border border-gray-200 dark:border-[#1e2535] rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-[#c8d3e6] placeholder-gray-400 dark:placeholder-[#4a5568] focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#7eb8f7]"
          />
          <button
            type="submit"
            className="bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] px-6 py-3 rounded-xl text-sm font-semibold hover:bg-blue-600 transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span className="text-sm font-medium text-gray-700 dark:text-[#c8d3e6]">Filters:</span>

        <input
          type="number"
          placeholder="Min price"
          value={minPrice}
          onChange={e => setMinPrice(e.target.value)}
          className="w-28 bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-[#c8d3e6] focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="number"
          placeholder="Max price"
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
          className="w-28 bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-[#c8d3e6] focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={ordering}
          onChange={e => setOrdering(e.target.value)}
          className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-[#c8d3e6] focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="-created_at">Newest first</option>
          <option value="created_at">Oldest first</option>
          <option value="price">Price: low to high</option>
          <option value="-price">Price: high to low</option>
          <option value="-average_rating">Top rated</option>
        </select>

        {(search || minPrice || maxPrice) && (
          <button
            onClick={() => { setSearch(''); setSearchInput(''); setMinPrice(''); setMaxPrice('') }}
            className="text-sm text-red-500 hover:text-red-600 transition"
          >
            Clear filters
          </button>
        )}

        <span className="ml-auto text-sm text-gray-400 dark:text-[#4a5568]">
          {products.length} product{products.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Products grid */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 dark:border-[#7eb8f7]"></div>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 dark:text-[#4a5568] text-lg">No products found</p>
          <p className="text-gray-400 dark:text-[#4a5568] text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}