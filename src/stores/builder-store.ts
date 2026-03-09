import { create } from 'zustand'
import type {
  BuilderFlower,
  PackagingOption,
  BouquetSize,
} from '@/types/builder'
import { getPackagingPrice, MIN_STEMS } from '@/types/builder'

type BuilderState = {
  flowers: BuilderFlower[]
  packaging: PackagingOption
  size: BouquetSize
  presetName: string | null

  // Actions
  addFlower: (flower: BuilderFlower) => void
  removeFlower: (flowerId: string, colorId: string) => void
  updateQuantity: (flowerId: string, colorId: string, quantity: number) => void
  setPackaging: (packaging: PackagingOption) => void
  setSize: (size: BouquetSize) => void
  loadPreset: (preset: { flowers: BuilderFlower[]; name: string }) => void
  clearBuilder: () => void

  // Computed
  totalStems: () => number
  subtotal: () => number
  packagingPrice: () => number
  total: () => number
  meetsMinimum: () => boolean
}

export const useBuilderStore = create<BuilderState>((set, get) => ({
  flowers: [],
  packaging: 'classic-paper',
  size: 'medium',
  presetName: null,

  addFlower: (flower) => {
    const { flowers } = get()
    // Check if same flower + color already exists
    const existingIndex = flowers.findIndex(
      (f) => f.flowerId === flower.flowerId && f.colorId === flower.colorId
    )

    if (existingIndex !== -1) {
      // Update quantity of existing flower
      const updated = [...flowers]
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + flower.quantity,
      }
      set({ flowers: updated, presetName: null })
    } else {
      // Add new flower
      set({ flowers: [...flowers, flower], presetName: null })
    }
  },

  removeFlower: (flowerId, colorId) => {
    const { flowers } = get()
    set({
      flowers: flowers.filter(
        (f) => !(f.flowerId === flowerId && f.colorId === colorId)
      ),
      presetName: null,
    })
  },

  updateQuantity: (flowerId, colorId, quantity) => {
    const { flowers, removeFlower } = get()

    if (quantity <= 0) {
      removeFlower(flowerId, colorId)
      return
    }

    set({
      flowers: flowers.map((f) =>
        f.flowerId === flowerId && f.colorId === colorId
          ? { ...f, quantity }
          : f
      ),
      presetName: null,
    })
  },

  setPackaging: (packaging) => {
    set({ packaging })
  },

  setSize: (size) => {
    set({ size })
  },

  loadPreset: (preset) => {
    set({
      flowers: preset.flowers,
      presetName: preset.name,
      packaging: 'classic-paper',
      size: 'medium',
    })
  },

  clearBuilder: () => {
    set({
      flowers: [],
      packaging: 'classic-paper',
      size: 'medium',
      presetName: null,
    })
  },

  totalStems: () => {
    return get().flowers.reduce((total, f) => total + f.quantity, 0)
  },

  subtotal: () => {
    return get().flowers.reduce(
      (total, f) => total + f.pricePerStem * f.quantity,
      0
    )
  },

  packagingPrice: () => {
    return getPackagingPrice(get().packaging)
  },

  total: () => {
    return get().subtotal() + get().packagingPrice()
  },

  meetsMinimum: () => {
    return get().totalStems() >= MIN_STEMS
  },
}))
