import api from './axios'
import type { AuthTokens, User } from '../types'

export const authApi = {
  register: (data: {
    email: string
    first_name: string
    last_name: string
    password: string
    password2: string
  }) => api.post('/auth/register/', data),

  login: (email: string, password: string) =>
    api.post<AuthTokens>('/auth/token/', { email, password }),

  logout: (refresh: string) =>
    api.post('/auth/logout/', { refresh }),

  getMe: () => api.get<User>('/auth/me/'),

  updateProfile: (data: { first_name: string; last_name: string }) =>
    api.patch<User>('/auth/me/update/', data),

  changePassword: (data: {
    old_password: string
    new_password: string
    new_password2: string
  }) => api.post('/auth/me/change-password/', data),
}