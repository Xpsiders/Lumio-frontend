import api from './axios'
import type { Order } from '../types'

export const ordersApi = {
  list: () => api.get<Order[]>('/orders/'),

  detail: (id: string) => api.get<Order>(`/orders/${id}/`),

  create: (shipping_address: string) =>
    api.post<Order>('/orders/create/', { shipping_address }),

  cancel: (id: string) =>
    api.post<Order>(`/orders/${id}/cancel/`),
}