import api from './axios'
import type { Cart } from '../types'

export const cartApi = {
  get: () => api.get<Cart>('/cart/'),

  add: (product_id: string, quantity: number) =>
    api.post<Cart>('/cart/', { product_id, quantity }),

  update: (item_id: string, quantity: number) =>
    api.patch<Cart>(`/cart/items/${item_id}/`, { quantity }),

  remove: (item_id: string) =>
    api.delete<Cart>(`/cart/items/${item_id}/`),

  clear: () => api.delete('/cart/'),
}