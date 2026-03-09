import type { PackagingOption, BuilderFlower } from './builder'

export type CartItem = {
  id: string
  type: 'flower' | 'bouquet' | 'custom'
  name: string
  quantity: number
  unitPrice: number
  imageUrl?: string
  packaging?: PackagingOption
  // For custom bouquets - stores the full builder state for editing
  customDetails?: {
    flowers: Array<{ name: string; color: string; quantity: number }>
    builderFlowers?: BuilderFlower[] // Full builder state for "Edit" functionality
    noteText?: string
    noteImageUrl?: string
  }
}
