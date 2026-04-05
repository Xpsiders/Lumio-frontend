import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store'
import { fetchMe } from '../../store/slices/authSlice'
import { authApi } from '../../api/auth'

export default function AccountPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { user } = useSelector((state: RootState) => state.auth)

  const [profileForm, setProfileForm] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || ''
  })
  const [passwordForm, setPasswordForm] = useState({
    old_password: '',
    new_password: '',
    new_password2: ''
  })

  const [profileLoading, setProfileLoading] = useState(false)
  const [profileSuccess, setProfileSuccess] = useState(false)
  const [profileError, setProfileError] = useState<string | null>(null)

  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordSuccess, setPasswordSuccess] = useState(false)
  const [passwordError, setPasswordError] = useState<string | null>(null)

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setProfileLoading(true)
    setProfileError(null)
    setProfileSuccess(false)
    try {
      await authApi.updateProfile(profileForm)
      await dispatch(fetchMe())
      setProfileSuccess(true)
      setTimeout(() => setProfileSuccess(false), 3000)
    } catch (err: any) {
      setProfileError(err.response?.data?.detail || 'Update failed')
    } finally {
      setProfileLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (passwordForm.new_password !== passwordForm.new_password2) {
      setPasswordError('Passwords do not match')
      return
    }
    setPasswordLoading(true)
    setPasswordError(null)
    setPasswordSuccess(false)
    try {
      await authApi.changePassword(passwordForm)
      setPasswordSuccess(true)
      setPasswordForm({ old_password: '', new_password: '', new_password2: '' })
      setTimeout(() => setPasswordSuccess(false), 3000)
    } catch (err: any) {
      setPasswordError(err.response?.data?.old_password?.[0] || err.response?.data?.detail || 'Failed to change password')
    } finally {
      setPasswordLoading(false)
    }
  }

  const inputClass = "w-full bg-gray-50 dark:bg-[#0f1117] border border-gray-200 dark:border-[#1e2535] rounded-lg px-4 py-2.5 text-sm text-gray-900 dark:text-[#c8d3e6] focus:outline-none focus:ring-2 focus:ring-blue-500"
  const labelClass = "block text-sm font-medium text-gray-700 dark:text-[#c8d3e6] mb-1.5"

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-[#c8d3e6] mb-6">My account</h1>

      {/* Profile info */}
      <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-[#1a2a3f] flex items-center justify-center text-xl font-bold text-blue-600 dark:text-[#7eb8f7]">
            {user?.first_name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-[#c8d3e6]">
              {user?.first_name} {user?.last_name}
            </p>
            <p className="text-sm text-gray-500 dark:text-[#8892a4]">{user?.email}</p>
            <span className="text-xs font-medium text-blue-500 dark:text-[#7eb8f7] capitalize">{user?.role}</span>
          </div>
        </div>

        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6]">Update profile</h2>

          {profileError && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-lg px-4 py-3">
              {profileError}
            </div>
          )}
          {profileSuccess && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-600 dark:text-green-400 text-sm rounded-lg px-4 py-3">
              Profile updated successfully!
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>First name</label>
              <input
                type="text"
                value={profileForm.first_name}
                onChange={e => setProfileForm({ ...profileForm, first_name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Last name</label>
              <input
                type="text"
                value={profileForm.last_name}
                onChange={e => setProfileForm({ ...profileForm, last_name: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={profileLoading}
            className="bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-600 transition disabled:opacity-50"
          >
            {profileLoading ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      </div>

      {/* Change password */}
      <div className="bg-white dark:bg-[#161b27] border border-gray-200 dark:border-[#1e2535] rounded-2xl p-6">
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-[#c8d3e6]">Change password</h2>

          {passwordError && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-lg px-4 py-3">
              {passwordError}
            </div>
          )}
          {passwordSuccess && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-600 dark:text-green-400 text-sm rounded-lg px-4 py-3">
              Password changed successfully!
            </div>
          )}

          <div>
            <label className={labelClass}>Current password</label>
            <input type="password" value={passwordForm.old_password} onChange={e => setPasswordForm({ ...passwordForm, old_password: e.target.value })} className={inputClass} required />
          </div>
          <div>
            <label className={labelClass}>New password</label>
            <input type="password" value={passwordForm.new_password} onChange={e => setPasswordForm({ ...passwordForm, new_password: e.target.value })} className={inputClass} required />
          </div>
          <div>
            <label className={labelClass}>Confirm new password</label>
            <input type="password" value={passwordForm.new_password2} onChange={e => setPasswordForm({ ...passwordForm, new_password2: e.target.value })} className={inputClass} required />
          </div>

          <button
            type="submit"
            disabled={passwordLoading}
            className="bg-blue-500 dark:bg-[#7eb8f7] text-white dark:text-[#0f1117] px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-600 transition disabled:opacity-50"
          >
            {passwordLoading ? 'Changing...' : 'Change password'}
          </button>
        </form>
      </div>
    </div>
  )
}