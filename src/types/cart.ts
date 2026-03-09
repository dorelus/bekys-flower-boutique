export type CartItem = {
  id: string
  type: 'flower' | 'bouquet' | 'custom'
  name: string
  quantity: number
  unitPrice: number
  imageUrl?: string
  // For custom bouquets
  customDetails?: {
    flowers: Array<{ name: string; color: string; quantity: number }>
    noteText?: string
    noteImageUrl?: string
  }
}
