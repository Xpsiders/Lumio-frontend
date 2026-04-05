import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../store'
import { login } from '../../store/slices/authSlice'

export default function LoginPage() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state: RootState) => state.auth)

  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = await dispatch(login(form))
    if (login.fulfilled.match(result)) {
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#0f1117] px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-500 dark:text-[#7eb8f7]">Lumio</h1>
          <p className="text-gray-500 dark:text-[#8892a4] mt-2 text-sm">Sign in to your account</p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-8">

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-lg px-4 py-3 mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c8d3e6] mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                required
                className="w-full bg-gray-50 dark:bg-[#0f1117] border border-gray-200 dark:border-[#1e2535] rounded-lg px-4 py-2.5 text-sm text-gray-900 dark:text-[#c8d3e6] placeholder-gray-400 dark:placeholder-[#4a5568] focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#7eb8f7]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c8d3e6] mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                required
                className="w-full bg-gray-50 dark:bg-[#0f1117] border border-gray-200 dark:border-[#1e2535] rounded-lg px-4 py-2.5 text-sm text-gray-900 dark:text-[#c8d3e6] placeholder-gray-400 dark:placeholder-[#4a5568] focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#7eb8f7]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] font-semibold py-2.5 rounded-lg text-sm hover:bg-blue-600 dark:hover:bg-[#6aa8e7] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 dark:text-[#8892a4] mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-500 dark:text-[#7eb8f7] font-medium hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}