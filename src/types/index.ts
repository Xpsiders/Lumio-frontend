export interface User {
  id: string
  email: string
  first_name: string
  last_name: string
  role: 'buyer' | 'seller' | 'admin'
  created_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  stock: number
  in_stock: boolean
  image: string | null
  category: Category
  average_rating: number | null
  review_count: number
  created_at: string
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  subtotal: number
}

export interface Cart {
  id: string
  items: CartItem[]
  total: number
  item_count: number
}

export interface OrderItem {
  id: string
  product: string
  product_name: string
  product_price: number
  quantity: number
  subtotal: number
}

export interface Order {
  id: string
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  shipping_address: string
  total_price: number
  items: OrderItem[]
  created_at: string
}

export interface Store {
  id: string
  name: string
  slug: string
  description: string
  logo: string | null
  status: 'pending' | 'approved' | 'suspended'
  owner_email: string
  created_at: string
}

export interface Review {
  id: string
  user_email: string
  user_name: string
  rating: number
  title: string
  body: string
  is_verified_purchase: boolean
  created_at: string
}

export interface AuthTokens {
  access: string
  refresh: string
}