'use client'

import { Flower2 } from 'lucide-react'
import {
  FlowerPicker,
  BouquetSummary,
  MobileBouquetSummary,
  PresetLoader,
  NoteSection,
} from '@/components/builder'

export function CustomBouquetBuilder() {
  return (
    <div className="container mx-auto px-4 py-8 pb-32 lg:pb-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Flower2 className="h-8 w-8 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Build Your Custom Bouquet
          </h1>
        </div>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Choose your favorite flowers, pick the perfect colors, and select beautiful packaging
          to create a bouquet that&apos;s uniquely yours.
        </p>
      </div>

      {/* Preset Banner */}
      <PresetLoader />

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Panel - Flower Picker */}
        <div className="lg:col-span-2 space-y-6">
          <FlowerPicker />
          
          {/* Note Section */}
          <NoteSection />
        </div>

        {/* Right Panel - Summary (Desktop) */}
        <div className="hidden lg:block">
          <BouquetSummary />
        </div>
      </div>

      {/* Mobile Summary - Sticky Bottom */}
      <MobileBouquetSummary />
    </div>
  )
}
