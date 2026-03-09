import type {
  FlowerWithColors,
  CategoryWithCount,
  BouquetPresetWithItems,
  FlowerFilters,
} from '@/types/flower'
import {
  flowers as sampleFlowers,
  categories as sampleCategories,
  bouquetPresets as sampleBouquetPresets,
} from '@/server/data/flowers'

/**
 * Get flowers with optional filters
 * TODO: Replace with Prisma query when DB is available
 */
export async function getFlowers(
  filters?: FlowerFilters
): Promise<FlowerWithColors[]> {
  let result = [...sampleFlowers]

  // Filter by category
  if (filters?.categorySlug) {
    result = result.filter(
      (flower) => flower.category.slug === filters.categorySlug
    )
  }

  // Filter by price range
  if (filters?.minPrice !== undefined) {
    result = result.filter((flower) => flower.basePrice >= filters.minPrice!)
  }
  if (filters?.maxPrice !== undefined) {
    result = result.filter((flower) => flower.basePrice <= filters.maxPrice!)
  }

  // Sort
  if (filters?.sort) {
    switch (filters.sort) {
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name))
        break
      case 'price-asc':
        result.sort((a, b) => a.basePrice - b.basePrice)
        break
      case 'price-desc':
        result.sort((a, b) => b.basePrice - a.basePrice)
        break
    }
  }

  return result
}

/**
 * Get a single flower by ID
 * TODO: Replace with Prisma query when DB is available
 */
export async function getFlowerById(
  id: string
): Promise<FlowerWithColors | null> {
  return sampleFlowers.find((flower) => flower.id === id) ?? null
}

/**
 * Get all categories with flower counts
 * TODO: Replace with Prisma query when DB is available
 */
export async function getCategories(): Promise<CategoryWithCount[]> {
  return sampleCategories
}

/**
 * Get all bouquet presets with their items
 * TODO: Replace with Prisma query when DB is available
 */
export async function getBouquetPresets(): Promise<BouquetPresetWithItems[]> {
  return sampleBouquetPresets
}

/**
 * Get a single bouquet preset by ID
 * TODO: Replace with Prisma query when DB is available
 */
export async function getBouquetPresetById(
  id: string
): Promise<BouquetPresetWithItems | null> {
  return sampleBouquetPresets.find((preset) => preset.id === id) ?? null
}

/**
 * Get all bouquet preset IDs (for static generation)
 * TODO: Replace with Prisma query when DB is available
 */
export async function getAllBouquetPresetIds(): Promise<string[]> {
  return sampleBouquetPresets.map((preset) => preset.id)
}
