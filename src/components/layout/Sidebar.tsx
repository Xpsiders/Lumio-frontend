import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../../store'
import { logout } from '../../store/slices/authSlice'

function Icon({ name }: { name: string }) {
  const cls = "w-4 h-4 flex-shrink-0"
  const sw = "1.8"
  if (name === 'home') return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={sw}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
  if (name === 'grid') return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={sw}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>
  if (name === 'cart') return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={sw}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
  if (name === 'orders') return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={sw}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
  if (name === 'user') return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={sw}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
  if (name === 'store') return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={sw}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17"/></svg>
  if (name === 'dashboard') return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={sw}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
  if (name === 'chevron') return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={sw}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
  if (name === 'menu') return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={sw}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
  if (name === 'logout') return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={sw}><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
  return null
}

const navItems = [
  {
    label: 'Store',
    items: [
      { to: '/', icon: 'home', label: 'Home' },
      { to: '/products', icon: 'grid', label: 'All products' },
      { to: '/cart', icon: 'cart', label: 'Cart' },
      { to: '/orders', icon: 'orders', label: 'My orders' },
    ]
  },
  {
    label: 'Account',
    items: [
      { to: '/account', icon: 'user', label: 'Profile' },
      { to: '/seller/register', icon: 'store', label: 'Become a seller' },
    ]
  }
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth)
  const { cart } = useSelector((state: RootState) => state.cart)

  const handleLogout = async () => {
    await dispatch(logout())
    navigate('/login')
  }

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  return (
    <>
      {/* Overlay for mobile when open */}
      {!collapsed && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => setCollapsed(true)}
        />
      )}

      <aside className={`
        relative flex flex-col h-screen sticky top-0 z-30
        bg-white dark:bg-[#161b27]
        border-r border-gray-200 dark:border-[#1e2535]
        transition-all duration-300 ease-in-out
        ${collapsed ? 'w-16' : 'w-56'}
      `}>

        {/* Logo + toggle */}
        <div className="flex items-center justify-between px-3 py-5 border-b border-gray-200 dark:border-[#1e2535]">
          {!collapsed && (
            <span className="text-xl font-bold text-blue-500 dark:text-[#7eb8f7] tracking-tight">
              Lumio
            </span>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`p-2 rounded-lg text-gray-500 dark:text-[#8892a4] hover:bg-gray-100 dark:hover:bg-[#1e2535] transition ${collapsed ? 'mx-auto' : ''}`}
          >
            {collapsed ? <Icon name="menu" /> : <Icon name="chevron" />}
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-2 py-4 space-y-6 overflow-y-auto overflow-x-hidden">
          {navItems.map(section => (
            <div key={section.label}>
              {!collapsed && (
                <p className="text-xs text-gray-400 dark:text-[#4a5568] uppercase tracking-wider px-2 mb-2">
                  {section.label}
                </p>
              )}
              <div className="space-y-0.5">
                {section.items.map(item => (
                  <Link
                    key={item.to}
                    to={item.to}
                    title={collapsed ? item.label : ''}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive(item.to)
                        ? 'bg-blue-50 dark:bg-[#1a2a3f] text-blue-600 dark:text-[#7eb8f7]'
                        : 'text-gray-600 dark:text-[#8892a4] hover:bg-gray-100 dark:hover:bg-[#1e2535] hover:text-gray-900 dark:hover:text-[#c8d3e6]'
                    } ${collapsed ? 'justify-center' : ''}`}
                  >
                    <Icon name={item.icon} />
                    {!collapsed && (
                      <>
                        <span>{item.label}</span>
                        {item.label === 'Cart' && cart && cart.item_count > 0 && (
                          <span className="ml-auto bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] text-xs font-semibold rounded-full px-2 py-0.5">
                            {cart.item_count}
                          </span>
                        )}
                      </>
                    )}
                    {collapsed && item.label === 'Cart' && cart && cart.item_count > 0 && (
                      <span className="absolute top-1 right-1 bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                        {cart.item_count}
                      </span>
                    )}
                  </Link>
                ))}

                {/* Seller dashboard */}
                {section.label === 'Account' && user?.role === 'seller' && (
                  <Link
                    to="/seller/dashboard"
                    title={collapsed ? 'Seller dashboard' : ''}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive('/seller/dashboard')
                        ? 'bg-blue-50 dark:bg-[#1a2a3f] text-blue-600 dark:text-[#7eb8f7]'
                        : 'text-gray-600 dark:text-[#8892a4] hover:bg-gray-100 dark:hover:bg-[#1e2535]'
                    } ${collapsed ? 'justify-center' : ''}`}
                  >
                    <Icon name="dashboard" />
                    {!collapsed && <span>Seller dashboard</span>}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom user section */}
        <div className="p-2 border-t border-gray-200 dark:border-[#1e2535]">
          {isAuthenticated ? (
            <div className="space-y-1">
              {!collapsed && (
                <div className="flex items-center gap-3 px-3 py-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-[#1a2a3f] flex items-center justify-center text-xs font-semibold text-blue-600 dark:text-[#7eb8f7] flex-shrink-0">
                    {user?.first_name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-[#c8d3e6] truncate">
                      {user?.first_name || user?.email}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-[#4a5568] capitalize">{user?.role}</p>
                  </div>
                </div>
              )}
              <button
                onClick={handleLogout}
                title={collapsed ? 'Logout' : ''}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition ${collapsed ? 'justify-center' : ''}`}
              >
                <Icon name="logout" />
                {!collapsed && <span>Logout</span>}
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              {!collapsed ? (
                <>
                  <Link to="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 dark:text-[#8892a4] hover:bg-gray-100 dark:hover:bg-[#1e2535]">
                    Sign in
                  </Link>
                  <Link to="/register" className="flex items-center justify-center px-3 py-2.5 rounded-lg text-sm bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] font-medium hover:bg-blue-600 transition">
                    Create account
                  </Link>
                </>
              ) : (
                <Link to="/login" title="Sign in" className="flex items-center justify-center px-3 py-2.5 rounded-lg text-sm text-gray-600 dark:text-[#8892a4] hover:bg-gray-100 dark:hover:bg-[#1e2535]">
                  <Icon name="user" />
                </Link>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  )
}