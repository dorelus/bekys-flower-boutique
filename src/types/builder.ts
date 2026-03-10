/** Flower item in the custom bouquet builder */
export type BuilderFlower = {
  flowerId: string
  flowerName: string
  colorId: string
  colorName: string
  colorHex: string
  quantity: number
  pricePerStem: number
}

/** Available packaging options */
export type PackagingOption = 'classic-paper' | 'burlap' | 'luxury-box' | 'glass-vase'

/** Bouquet size guidance */
export type BouquetSize = 'small' | 'medium' | 'large'

/** Packaging option details */
export type PackagingDetails = {
  id: PackagingOption
  name: string
  price: number
  emoji: string
  description: string
}

/** Size option details */
export type SizeDetails = {
  id: BouquetSize
  name: string
  minStems: number
  maxStems: number
  description: string
}

/** Available packaging options with details */
export const PACKAGING_OPTIONS: PackagingDetails[] = [
  {
    id: 'classic-paper',
    name: 'Classic Paper',
    price: 0,
    emoji: '📄',
    description: 'Simple and elegant kraft paper wrap',
  },
  {
    id: 'burlap',
    name: 'Burlap',
    price: 15.75,
    emoji: '🪢',
    description: 'Rustic burlap wrap with ribbon',
  },
  {
    id: 'luxury-box',
    name: 'Luxury Box',
    price: 36,
    emoji: '🎁',
    description: 'Premium gift box presentation',
  },
  {
    id: 'glass-vase',
    name: 'Glass Vase',
    price: 54,
    emoji: '🏺',
    description: 'Elegant glass vase included',
  },
]

/** Size options with stem guidance */
export const SIZE_OPTIONS: SizeDetails[] = [
  {
    id: 'small',
    name: 'Small',
    minStems: 6,
    maxStems: 12,
    description: '6-12 stems',
  },
  {
    id: 'medium',
    name: 'Medium',
    minStems: 12,
    maxStems: 24,
    description: '12-24 stems',
  },
  {
    id: 'large',
    name: 'Large',
    minStems: 24,
    maxStems: 50,
    description: '24-50 stems',
  },
]

/** Minimum stems required to add to cart */
export const MIN_STEMS = 3

/** Get packaging price by option ID */
export function getPackagingPrice(option: PackagingOption): number {
  const found = PACKAGING_OPTIONS.find((p) => p.id === option)
  return found?.price ?? 0
}

/** Get packaging details by option ID */
export function getPackagingDetails(option: PackagingOption): PackagingDetails | undefined {
  return PACKAGING_OPTIONS.find((p) => p.id === option)
}

/** Get size details by size ID */
export function getSizeDetails(size: BouquetSize): SizeDetails | undefined {
  return SIZE_OPTIONS.find((s) => s.id === size)
}
