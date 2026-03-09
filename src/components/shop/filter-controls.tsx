'use client'

import { useCallback, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { SlidersHorizontal, X } from 'lucide-react'
import type { CategoryWithCount } from '@/types/flower'

type FilterControlsProps = {
  categories: CategoryWithCount[]
}

const SORT_OPTIONS = [
  { value: 'name-asc', label: 'Name A-Z' },
  { value: 'name-desc', label: 'Name Z-A' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
] as const

const PRICE_RANGES = [
  { value: 'all', label: 'All Prices', min: undefined, max: undefined },
  { value: 'under-5', label: 'Under $5', min: undefined, max: 5 },
  { value: '5-10', label: '$5 - $10', min: 5, max: 10 },
  { value: 'over-10', label: 'Over $10', min: 10, max: undefined },
] as const

export function FilterControls({ categories }: FilterControlsProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const currentCategory = searchParams.get('category') || 'all'
  const currentSort = searchParams.get('sort') || 'name-asc'
  const currentPriceMin = searchParams.get('minPrice')
  const currentPriceMax = searchParams.get('maxPrice')

  // Determine current price range
  const getCurrentPriceRange = () => {
    if (!currentPriceMin && !currentPriceMax) return 'all'
    if (!currentPriceMin && currentPriceMax === '5') return 'under-5'
    if (currentPriceMin === '5' && currentPriceMax === '10') return '5-10'
    if (currentPriceMin === '10' && !currentPriceMax) return 'over-10'
    return 'all'
  }

  const updateFilters = useCallback(
    (updates: Record<string, string | undefined>) => {
      const params = new URLSearchParams(searchParams.toString())

      Object.entries(updates).forEach(([key, value]) => {
        if (value === undefined || value === 'all') {
          params.delete(key)
        } else {
          params.set(key, value)
        }
      })

      const queryString = params.toString()
      router.push(queryString ? `/shop?${queryString}` : '/shop', {
        scroll: false,
      })
    },
    [router, searchParams]
  )

  const handleCategoryChange = (value: string) => {
    updateFilters({ category: value === 'all' ? undefined : value })
  }

  const handleSortChange = (value: string) => {
    updateFilters({ sort: value })
  }

  const handlePriceChange = (value: string) => {
    const range = PRICE_RANGES.find((r) => r.value === value)
    updateFilters({
      minPrice: range?.min?.toString(),
      maxPrice: range?.max?.toString(),
    })
  }

  const clearFilters = () => {
    router.push('/shop', { scroll: false })
  }

  const hasActiveFilters =
    currentCategory !== 'all' ||
    getCurrentPriceRange() !== 'all'

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <h4 className="text-sm font-medium mb-3">Category</h4>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={currentCategory === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleCategoryChange('all')}
          >
            All
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={currentCategory === cat.slug ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleCategoryChange(cat.slug)}
            >
              {cat.name}
              <span className="ml-1 text-xs opacity-70">
                ({cat._count.flowers})
              </span>
            </Button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-sm font-medium mb-3">Price Range</h4>
        <div className="flex flex-wrap gap-2">
          {PRICE_RANGES.map((range) => (
            <Button
              key={range.value}
              variant={
                getCurrentPriceRange() === range.value ? 'default' : 'outline'
              }
              size="sm"
              onClick={() => handlePriceChange(range.value)}
            >
              {range.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h4 className="text-sm font-medium mb-3">Sort By</h4>
        <Select value={currentSort} onValueChange={handleSortChange}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="w-full"
        >
          <X className="w-4 h-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden md:block">
        <FilterContent />
      </div>

      {/* Mobile Filters */}
      <div className="md:hidden flex items-center gap-2 mb-4">
        <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="flex-1">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              {hasActiveFilters && (
                <span className="ml-2 w-2 h-2 rounded-full bg-primary" />
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px]">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>

        {/* Mobile Sort Select */}
        <Select value={currentSort} onValueChange={handleSortChange}>
          <SelectTrigger className="flex-1">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </>
  )
}
