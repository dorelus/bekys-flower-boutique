import { create } from 'zustand'
import type {
  FlowerWithColors,
  CategoryWithCount,
  BouquetPresetWithItems,
  BouquetPresetItem,
} from '@/types/flower'
import {
  flowers as initialFlowers,
  categories as initialCategories,
  bouquetPresets as initialPresets,
  colors as initialColors,
} from '@/server/data/flowers'
import {
  FREE_DELIVERY_THRESHOLD,
  SAME_DAY_CUTOFF_HOUR,
  STANDARD_DELIVERY_FEE,
  EXPRESS_DELIVERY_FEE,
  SAME_DAY_DELIVERY_FEE,
  getBlockedDates,
} from '@/server/data/delivery'

/**
 * Admin store for product & inventory management
 * 
 * NOTE: All data changes are in-memory only — resets on page refresh.
 * In production, these actions would call Prisma mutations instead.
 */

export type Color = {
  id: string
  name: string
  hex: string
}

export type DeliverySettings = {
  freeDeliveryThreshold: number
  sameDayCutoffHour: number
  sameDayEnabled: boolean
  standardDeliveryFee: number
  expressDeliveryFee: number
  sameDayDeliveryFee: number
  blockedDates: string[] // ISO date strings
}

type AdminState = {
  // Data
  flowers: FlowerWithColors[]
  categories: CategoryWithCount[]
  presets: BouquetPresetWithItems[]
  colors: Color[]
  deliverySettings: DeliverySettings

  // Flower actions
  addFlower: (flower: Omit<FlowerWithColors, 'id'>) => string
  updateFlower: (id: string, updates: Partial<FlowerWithColors>) => void
  deleteFlower: (id: string) => void
  toggleFlowerStock: (id: string) => void
  bulkToggleStock: (ids: string[], inStock: boolean) => void

  // Category actions
  addCategory: (name: string) => string
  updateCategory: (id: string, name: string) => void
  deleteCategory: (id: string) => boolean // returns false if flowers use it

  // Preset actions
  addPreset: (preset: Omit<BouquetPresetWithItems, 'id' | 'items'> & { items: Omit<BouquetPresetItem, 'id'>[] }) => string
  updatePreset: (id: string, updates: Partial<BouquetPresetWithItems>) => void
  deletePreset: (id: string) => void

  // Delivery settings actions
  updateDeliverySettings: (settings: Partial<DeliverySettings>) => void
  addBlockedDate: (date: string) => void
  removeBlockedDate: (date: string) => void
}

// Generate unique IDs (in prod these would be from the DB)
let idCounter = Date.now()
const generateId = (prefix: string) => `${prefix}-${++idCounter}`

// Helper to create a slug from a name
const slugify = (name: string) => name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

export const useAdminStore = create<AdminState>((set, get) => ({
  // Initialize with sample data
  flowers: [...initialFlowers],
  categories: [...initialCategories],
  presets: [...initialPresets],
  colors: [...initialColors],
  deliverySettings: {
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
    sameDayCutoffHour: SAME_DAY_CUTOFF_HOUR,
    sameDayEnabled: true,
    standardDeliveryFee: STANDARD_DELIVERY_FEE,
    expressDeliveryFee: EXPRESS_DELIVERY_FEE,
    sameDayDeliveryFee: SAME_DAY_DELIVERY_FEE,
    blockedDates: getBlockedDates(),
  },

  // Flower actions
  addFlower: (flowerData) => {
    const id = generateId('flower')
    const newFlower: FlowerWithColors = {
      ...flowerData,
      id,
    }
    set((state) => ({
      flowers: [...state.flowers, newFlower],
      // Update category count
      categories: state.categories.map((cat) =>
        cat.id === newFlower.categoryId
          ? { ...cat, _count: { flowers: cat._count.flowers + 1 } }
          : cat
      ),
    }))
    return id
  },

  updateFlower: (id, updates) => {
    set((state) => {
      const oldFlower = state.flowers.find((f) => f.id === id)
      const updatedFlowers = state.flowers.map((f) =>
        f.id === id ? { ...f, ...updates } : f
      )

      // If category changed, update counts
      let updatedCategories = state.categories
      if (oldFlower && updates.categoryId && oldFlower.categoryId !== updates.categoryId) {
        updatedCategories = state.categories.map((cat) => {
          if (cat.id === oldFlower.categoryId) {
            return { ...cat, _count: { flowers: Math.max(0, cat._count.flowers - 1) } }
          }
          if (cat.id === updates.categoryId) {
            return { ...cat, _count: { flowers: cat._count.flowers + 1 } }
          }
          return cat
        })
      }

      return { flowers: updatedFlowers, categories: updatedCategories }
    })
  },

  deleteFlower: (id) => {
    set((state) => {
      const flower = state.flowers.find((f) => f.id === id)
      return {
        flowers: state.flowers.filter((f) => f.id !== id),
        // Update category count
        categories: flower
          ? state.categories.map((cat) =>
              cat.id === flower.categoryId
                ? { ...cat, _count: { flowers: Math.max(0, cat._count.flowers - 1) } }
                : cat
            )
          : state.categories,
      }
    })
  },

  toggleFlowerStock: (id) => {
    set((state) => ({
      flowers: state.flowers.map((f) =>
        f.id === id ? { ...f, inStock: !f.inStock } : f
      ),
    }))
  },

  bulkToggleStock: (ids, inStock) => {
    set((state) => ({
      flowers: state.flowers.map((f) =>
        ids.includes(f.id) ? { ...f, inStock } : f
      ),
    }))
  },

  // Category actions
  addCategory: (name) => {
    const id = generateId('cat')
    const newCategory: CategoryWithCount = {
      id,
      name,
      slug: slugify(name),
      _count: { flowers: 0 },
    }
    set((state) => ({
      categories: [...state.categories, newCategory],
    }))
    return id
  },

  updateCategory: (id, name) => {
    set((state) => ({
      categories: state.categories.map((c) =>
        c.id === id ? { ...c, name, slug: slugify(name) } : c
      ),
    }))
  },

  deleteCategory: (id) => {
    const { flowers } = get()
    const hasFlowers = flowers.some((f) => f.categoryId === id)
    if (hasFlowers) {
      return false
    }
    set((state) => ({
      categories: state.categories.filter((c) => c.id !== id),
    }))
    return true
  },

  // Preset actions
  addPreset: (presetData) => {
    const id = generateId('bouquet')
    const items = presetData.items.map((item) => ({
      ...item,
      id: generateId('item'),
    }))
    const newPreset: BouquetPresetWithItems = {
      ...presetData,
      id,
      items,
    }
    set((state) => ({
      presets: [...state.presets, newPreset],
    }))
    return id
  },

  updatePreset: (id, updates) => {
    set((state) => ({
      presets: state.presets.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updates,
              // Ensure items get IDs if they're new
              items: updates.items
                ? updates.items.map((item) => ({
                    ...item,
                    id: item.id || generateId('item'),
                  }))
                : p.items,
            }
          : p
      ),
    }))
  },

  deletePreset: (id) => {
    set((state) => ({
      presets: state.presets.filter((p) => p.id !== id),
    }))
  },

  // Delivery settings actions
  updateDeliverySettings: (settings) => {
    set((state) => ({
      deliverySettings: { ...state.deliverySettings, ...settings },
    }))
  },

  addBlockedDate: (date) => {
    set((state) => ({
      deliverySettings: {
        ...state.deliverySettings,
        blockedDates: state.deliverySettings.blockedDates.includes(date)
          ? state.deliverySettings.blockedDates
          : [...state.deliverySettings.blockedDates, date].sort(),
      },
    }))
  },

  removeBlockedDate: (date) => {
    set((state) => ({
      deliverySettings: {
        ...state.deliverySettings,
        blockedDates: state.deliverySettings.blockedDates.filter((d) => d !== date),
      },
    }))
  },
}))
