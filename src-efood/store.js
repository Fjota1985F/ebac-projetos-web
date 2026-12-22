import { createSlice, configureStore } from '@reduxjs/toolkit'
const cart = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    add(items, {payload}) {
      const item = items.find(i => i.id === payload.id)
      if (item) item.quantity += 1
      else items.push({...payload, quantity: 1})
    },
    remove(items, {payload}) {
      return items.filter(i => i.id !== payload)
    },
    clear() {
      return []
    }
  }
})
export const { add, remove, clear } = cart.actions
export const store = configureStore({ reducer: {cart: cart.reducer} })
export const total = items => items.reduce((sum, item) =>
  sum + Math.round(item.preco * 100) * item.quantity, 0) / 100
