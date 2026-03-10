import type {
  FlowerWithColors,
  CategoryWithCount,
  BouquetPresetWithItems,
} from '@/types/flower'

/**
 * Sample flower data - matches the seed script
 * These will be replaced with Prisma queries when the database is available
 */

// Colors reference data
export const colors = [
  { id: 'color-red', name: 'Red', hex: '#DC143C' },
  { id: 'color-pink', name: 'Pink', hex: '#FF69B4' },
  { id: 'color-white', name: 'White', hex: '#FFFFFF' },
  { id: 'color-yellow', name: 'Yellow', hex: '#FFD700' },
  { id: 'color-orange', name: 'Orange', hex: '#FF8C00' },
  { id: 'color-purple', name: 'Purple', hex: '#9370DB' },
  { id: 'color-lavender', name: 'Lavender', hex: '#E6E6FA' },
] as const

// Categories
export const categories: CategoryWithCount[] = [
  { id: 'cat-classic', name: 'Classic', slug: 'classic', _count: { flowers: 2 } },
  { id: 'cat-garden', name: 'Garden', slug: 'garden', _count: { flowers: 2 } },
  { id: 'cat-exotic', name: 'Exotic', slug: 'exotic', _count: { flowers: 2 } },
  { id: 'cat-seasonal', name: 'Seasonal', slug: 'seasonal', _count: { flowers: 1 } },
]

// Flowers with colors
export const flowers: FlowerWithColors[] = [
  {
    id: 'flower-roses',
    name: 'Roses',
    description: 'Classic romantic roses, perfect for expressing love and admiration. Available in multiple colors to suit any occasion.',
    basePrice: 20.25,
    imageUrl: '/images/flowers/roses.jpg',
    inStock: true,
    categoryId: 'cat-classic',
    category: { id: 'cat-classic', name: 'Classic', slug: 'classic' },
    colors: [
      { colorId: 'color-red', color: { id: 'color-red', name: 'Red', hex: '#DC143C' } },
      { colorId: 'color-pink', color: { id: 'color-pink', name: 'Pink', hex: '#FF69B4' } },
      { colorId: 'color-white', color: { id: 'color-white', name: 'White', hex: '#FFFFFF' } },
      { colorId: 'color-yellow', color: { id: 'color-yellow', name: 'Yellow', hex: '#FFD700' } },
    ],
  },
  {
    id: 'flower-tulips',
    name: 'Tulips',
    description: 'Elegant spring tulips that bring freshness and color to any arrangement. Symbol of perfect love.',
    basePrice: 15.75,
    imageUrl: '/images/flowers/tulips.jpg',
    inStock: true,
    categoryId: 'cat-garden',
    category: { id: 'cat-garden', name: 'Garden', slug: 'garden' },
    colors: [
      { colorId: 'color-pink', color: { id: 'color-pink', name: 'Pink', hex: '#FF69B4' } },
      { colorId: 'color-red', color: { id: 'color-red', name: 'Red', hex: '#DC143C' } },
      { colorId: 'color-yellow', color: { id: 'color-yellow', name: 'Yellow', hex: '#FFD700' } },
      { colorId: 'color-purple', color: { id: 'color-purple', name: 'Purple', hex: '#9370DB' } },
    ],
  },
  {
    id: 'flower-lilies',
    name: 'Lilies',
    description: 'Majestic lilies with an enchanting fragrance. Perfect for adding elegance to any bouquet.',
    basePrice: 22.50,
    imageUrl: '/images/flowers/lilies.jpg',
    inStock: true,
    categoryId: 'cat-classic',
    category: { id: 'cat-classic', name: 'Classic', slug: 'classic' },
    colors: [
      { colorId: 'color-white', color: { id: 'color-white', name: 'White', hex: '#FFFFFF' } },
      { colorId: 'color-pink', color: { id: 'color-pink', name: 'Pink', hex: '#FF69B4' } },
      { colorId: 'color-orange', color: { id: 'color-orange', name: 'Orange', hex: '#FF8C00' } },
    ],
  },
  {
    id: 'flower-sunflowers',
    name: 'Sunflowers',
    description: 'Bright and cheerful sunflowers that bring warmth and happiness. Perfect for brightening someone\'s day.',
    basePrice: 18.00,
    imageUrl: '/images/flowers/sunflowers.jpg',
    inStock: true,
    categoryId: 'cat-seasonal',
    category: { id: 'cat-seasonal', name: 'Seasonal', slug: 'seasonal' },
    colors: [
      { colorId: 'color-yellow', color: { id: 'color-yellow', name: 'Yellow', hex: '#FFD700' } },
      { colorId: 'color-orange', color: { id: 'color-orange', name: 'Orange', hex: '#FF8C00' } },
    ],
  },
  {
    id: 'flower-daisies',
    name: 'Daisies',
    description: 'Simple and charming daisies that represent innocence and purity. Great for casual arrangements.',
    basePrice: 11.25,
    imageUrl: '/images/flowers/daisies.jpg',
    inStock: true,
    categoryId: 'cat-garden',
    category: { id: 'cat-garden', name: 'Garden', slug: 'garden' },
    colors: [
      { colorId: 'color-white', color: { id: 'color-white', name: 'White', hex: '#FFFFFF' } },
      { colorId: 'color-pink', color: { id: 'color-pink', name: 'Pink', hex: '#FF69B4' } },
      { colorId: 'color-yellow', color: { id: 'color-yellow', name: 'Yellow', hex: '#FFD700' } },
    ],
  },
  {
    id: 'flower-peonies',
    name: 'Peonies',
    description: 'Luxurious peonies with lush, full blooms. A symbol of romance, prosperity, and good fortune.',
    basePrice: 29.25,
    imageUrl: '/images/flowers/peonies.jpg',
    inStock: true,
    categoryId: 'cat-exotic',
    category: { id: 'cat-exotic', name: 'Exotic', slug: 'exotic' },
    colors: [
      { colorId: 'color-pink', color: { id: 'color-pink', name: 'Pink', hex: '#FF69B4' } },
      { colorId: 'color-white', color: { id: 'color-white', name: 'White', hex: '#FFFFFF' } },
    ],
  },
  {
    id: 'flower-orchids',
    name: 'Orchids',
    description: 'Exotic and sophisticated orchids that make a stunning statement. Perfect for special occasions.',
    basePrice: 31.50,
    imageUrl: '/images/flowers/orchids.jpg',
    inStock: true,
    categoryId: 'cat-exotic',
    category: { id: 'cat-exotic', name: 'Exotic', slug: 'exotic' },
    colors: [
      { colorId: 'color-white', color: { id: 'color-white', name: 'White', hex: '#FFFFFF' } },
      { colorId: 'color-purple', color: { id: 'color-purple', name: 'Purple', hex: '#9370DB' } },
      { colorId: 'color-pink', color: { id: 'color-pink', name: 'Pink', hex: '#FF69B4' } },
    ],
  },
]

// Bouquet Presets
export const bouquetPresets: BouquetPresetWithItems[] = [
  {
    id: 'bouquet-classic-romance',
    name: 'Classic Romance',
    description: 'A stunning arrangement of 12 red roses, the timeless symbol of love. Perfect for anniversaries, Valentine\'s Day, or expressing your deepest feelings.',
    price: 243.00,
    imageUrl: '/images/bouquets/classic-romance.jpg',
    items: [
      {
        id: 'item-1',
        flowerId: 'flower-roses',
        quantity: 12,
        flower: {
          id: 'flower-roses',
          name: 'Roses',
          basePrice: 20.25,
          imageUrl: '/images/flowers/roses.jpg',
        },
      },
    ],
  },
  {
    id: 'bouquet-spring-garden',
    name: 'Spring Garden',
    description: 'A delightful mix of tulips, daisies, and sunflowers that captures the essence of a spring garden. Brings joy and freshness to any space.',
    price: 191.25,
    imageUrl: '/images/bouquets/spring-garden.jpg',
    items: [
      {
        id: 'item-2',
        flowerId: 'flower-tulips',
        quantity: 6,
        flower: {
          id: 'flower-tulips',
          name: 'Tulips',
          basePrice: 15.75,
          imageUrl: '/images/flowers/tulips.jpg',
        },
      },
      {
        id: 'item-3',
        flowerId: 'flower-daisies',
        quantity: 4,
        flower: {
          id: 'flower-daisies',
          name: 'Daisies',
          basePrice: 11.25,
          imageUrl: '/images/flowers/daisies.jpg',
        },
      },
      {
        id: 'item-4',
        flowerId: 'flower-sunflowers',
        quantity: 3,
        flower: {
          id: 'flower-sunflowers',
          name: 'Sunflowers',
          basePrice: 18.00,
          imageUrl: '/images/flowers/sunflowers.jpg',
        },
      },
    ],
  },
  {
    id: 'bouquet-elegant-orchid',
    name: 'Elegant Orchid',
    description: 'A sophisticated arrangement featuring exotic orchids paired with elegant lilies. Perfect for those who appreciate refined beauty.',
    price: 342.00,
    imageUrl: '/images/bouquets/elegant-orchid.jpg',
    items: [
      {
        id: 'item-5',
        flowerId: 'flower-orchids',
        quantity: 8,
        flower: {
          id: 'flower-orchids',
          name: 'Orchids',
          basePrice: 31.50,
          imageUrl: '/images/flowers/orchids.jpg',
        },
      },
      {
        id: 'item-6',
        flowerId: 'flower-lilies',
        quantity: 4,
        flower: {
          id: 'flower-lilies',
          name: 'Lilies',
          basePrice: 22.50,
          imageUrl: '/images/flowers/lilies.jpg',
        },
      },
    ],
  },
]

/** Get total stem count for a bouquet */
export function getBouquetStemCount(bouquet: BouquetPresetWithItems): number {
  return bouquet.items.reduce((total, item) => total + item.quantity, 0)
}
