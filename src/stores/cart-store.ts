import { create } from 'zustand'
import type { CartItem } from '@/types/cart'

type CartState = {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  totalItems: () => number
  totalPrice: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: (item) => {
    const { items } = get()
    const existingItem = items.find((i) => i.id === item.id)

    if (existingItem) {
      set({
        items: items.map((i) =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + (item.quantity ?? 1) }
            : i
        ),
      })
    } else {
      set({
        items: [...items, { ...item, quantity: item.quantity ?? 1 }],
      })
    }
  },

  removeItem: (id) => {
    set({
      items: get().items.filter((item) => item.id !== id),
    })
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id)
      return
    }

    set({
      items: get().items.map((item) =>
        item.id === id ? { ...item, quantity } : item
      ),
    })
  },

  clearCart: () => {
    set({ items: [] })
  },

  totalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0)
  },

  totalPrice: () => {
    return get().items.reduce(
      (total, item) => total + item.unitPrice * item.quantity,
      0
    )
  },
}))
