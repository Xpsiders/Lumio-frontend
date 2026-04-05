import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Analytics } from '@vercel/analytics/react'
import type { AppDispatch, RootState } from './store'
import { fetchMe } from './store/slices/authSlice'
import { fetchCart } from './store/slices/cartSlice'
import Layout from './components/layout/Layout'
import HomePage from './pages/products/HomePage'
import ProductDetailPage from './pages/products/ProductDetailPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import CartPage from './pages/cart/CartPage'
import OrdersPage from './pages/orders/OrdersPage'
import OrderDetailPage from './pages/orders/OrdersDetailPage'
import AccountPage from './pages/account/AccountPage'
import SellerDashboardPage from './pages/seller/SellerDashboardPage'
import SellerRegisterPage from './pages/seller/SellerRegisterPage'
import CheckoutPage from './pages/orders/CheckoutPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth)
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />
}

function SellerRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth)
  if (!isAuthenticated) return <Navigate to="/login" />
  if (user?.role !== 'seller') return <Navigate to="/" />
  return <>{children}</>
}

export default function App() {
  const dispatch = useDispatch<AppDispatch>()
  const { isAuthenticated } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchMe())
      dispatch(fetchCart())
    }
  }, [isAuthenticated])

  return (
    <>
      <Analytics />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>

          {/* Public routes — no login needed */}
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected routes — login required */}
          <Route path="/cart" element={
            <ProtectedRoute><CartPage /></ProtectedRoute>
          } />
          <Route path="/orders" element={
            <ProtectedRoute><OrdersPage /></ProtectedRoute>
          } />
          <Route path="/orders/:id" element={
            <ProtectedRoute><OrderDetailPage /></ProtectedRoute>
          } />
          <Route path="/account" element={
            <ProtectedRoute><AccountPage /></ProtectedRoute>
          } />
          <Route path="/seller/register" element={
            <ProtectedRoute><SellerRegisterPage /></ProtectedRoute>
          } />
          <Route path="/seller/dashboard" element={
            <SellerRoute><SellerDashboardPage /></SellerRoute>
          } />
          <Route path="/checkout" element={
            <ProtectedRoute><CheckoutPage /></ProtectedRoute>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}