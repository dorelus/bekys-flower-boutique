/** Color information for a flower */
export type FlowerColor = {
  colorId: string
  color: {
    id: string
    name: string
    hex: string
  }
}

/** Flower with all related data */
export type FlowerWithColors = {
  id: string
  name: string
  description: string | null
  basePrice: number
  imageUrl: string | null
  inStock: boolean
  categoryId: string
  category: {
    id: string
    name: string
    slug: string
  }
  colors: FlowerColor[]
}

/** Category with flower count */
export type CategoryWithCount = {
  id: string
  name: string
  slug: string
  _count: {
    flowers: number
  }
}

/** Item in a bouquet preset */
export type BouquetPresetItem = {
  id: string
  flowerId: string
  quantity: number
  flower: {
    id: string
    name: string
    basePrice: number
    imageUrl: string | null
  }
}

/** Bouquet preset with all items */
export type BouquetPresetWithItems = {
  id: string
  name: string
  description: string | null
  price: number
  imageUrl: string | null
  items: BouquetPresetItem[]
}

/** Filter options for flower queries */
export type FlowerFilters = {
  categorySlug?: string
  minPrice?: number
  maxPrice?: number
  sort?: 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc'
}
