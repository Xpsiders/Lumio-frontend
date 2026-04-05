import { createSlice, createAsyncThunk, } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { cartApi } from '../../api/cart'
import type { Cart } from '../../types'

interface CartState {
  cart: Cart | null
  loading: boolean
  error: string | null
}

const initialState: CartState = {
  cart: null,
  loading: false,
  error: null
}

export const fetchCart = createAsyncThunk('cart/fetch', async () => {
  const response = await cartApi.get()
  return response.data
})

export const addToCart = createAsyncThunk(
  'cart/add',
  async (
    { product_id, quantity }: { product_id: string; quantity: number },
    { rejectWithValue }
  ) => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      window.location.href = '/login'
      return rejectWithValue('Not authenticated')
    }
    const response = await cartApi.add(product_id, quantity)
    return response.data
  }
)

export const removeFromCart = createAsyncThunk(
  'cart/remove',
  async (item_id: string) => {
    const response = await cartApi.remove(item_id)
    return response.data
  }
)

export const clearCart = createAsyncThunk('cart/clear', async () => {
  await cartApi.clear()
})

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => { state.loading = true })
      .addCase(fetchCart.fulfilled, (state, action: PayloadAction<Cart>) => {
        state.loading = false
        state.cart = action.payload
      })
      .addCase(addToCart.fulfilled, (state, action: PayloadAction<Cart>) => {
        state.cart = action.payload
      })
      .addCase(removeFromCart.fulfilled, (state, action: PayloadAction<Cart>) => {
        state.cart = action.payload
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.cart = null
      })
  }
})



export default cartSlice.reducer