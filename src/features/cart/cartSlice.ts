import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { CartItem, Product } from '../../types'
import { getCart } from '../../utils/storage'

type CartState = {
  items: CartItem[]
}

const initialState: CartState = {
  items: getCart()
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Product>) {
      const p = action.payload
      const existing = state.items.find(i => i.id === p.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail, quantity: 1 })
      }
    },
    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter(i => i.id !== action.payload)
    },
    updateQuantity(state, action: PayloadAction<{ id: number; quantity: number }>) {
      const { id, quantity } = action.payload
      const item = state.items.find(i => i.id === id)
      if (item) item.quantity = Math.max(1, quantity)
    },
    clearCart(state) {
      state.items = []
    }
  }
})

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer