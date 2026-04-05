import api from './axios'
import type { Product, Category } from '../types'

export const productsApi = {
  list: (params?: {
    search?: string
    min_price?: number
    max_price?: number
    category?: string
    ordering?: string
  }) => api.get<Product[]>('/products/', { params }),

  detail: (slug: string) =>
    api.get<Product>(`/products/${slug}/`),

  categories: () =>
    api.get<Category[]>('/products/categories/'),
}