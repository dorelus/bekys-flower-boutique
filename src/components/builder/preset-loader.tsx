'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { X, Sparkles } from 'lucide-react'
import { useBuilderStore } from '@/stores/builder-store'
import { bouquetPresets, flowers } from '@/server/data/flowers'
import type { BuilderFlower } from '@/types/builder'
import { Button } from '@/components/ui/button'

export function PresetLoader() {
  const searchParams = useSearchParams()
  const loadPreset = useBuilderStore((state) => state.loadPreset)
  const presetName = useBuilderStore((state) => state.presetName)
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const presetId = searchParams.get('preset')
    if (!presetId) return

    const preset = bouquetPresets.find((p) => p.id === presetId)
    if (!preset) return

    // Convert preset items to builder flowers
    const builderFlowers: BuilderFlower[] = preset.items.map((item) => {
      // Find the flower to get its colors and price
      const flower = flowers.find((f) => f.id === item.flowerId)
      const defaultColor = flower?.colors[0]

      return {
        flowerId: item.flowerId,
        flowerName: item.flower.name,
        colorId: defaultColor?.colorId ?? '',
        colorName: defaultColor?.color.name ?? '',
        colorHex: defaultColor?.color.hex ?? '#FFFFFF',
        quantity: item.quantity,
        pricePerStem: item.flower.basePrice,
      }
    })

    loadPreset({ flowers: builderFlowers, name: preset.name })
    setShowBanner(true)
  }, [searchParams, loadPreset])

  if (!showBanner || !presetName) return null

  return (
    <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Sparkles className="h-5 w-5 text-primary" />
        <div>
          <p className="font-medium text-foreground">
            Loaded preset: {presetName}
          </p>
          <p className="text-sm text-muted-foreground">
            Customize it below to make it your own!
          </p>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setShowBanner(false)}
        className="flex-shrink-0"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  )
}
