'use client'

import { useParams } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { useAdminStore } from '@/stores/admin-store'
import { PresetForm } from '@/components/admin'
import { Link } from '@/i18n/navigation'

export default function EditPresetPage() {
  const params = useParams()
  const presetId = params.id as string
  const { presets } = useAdminStore()
  
  const preset = presets.find((p) => p.id === presetId)

  if (!preset) {
    return (
      <div className="space-y-6">
        <Link
          href="/admin/products/presets"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Presets
        </Link>
        <div className="text-center py-12">
          <p className="text-slate-400">Preset not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Link
        href="/admin/products/presets"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Presets
      </Link>

      <div className="max-w-2xl">
        <PresetForm preset={preset} mode="edit" />
      </div>
    </div>
  )
}
