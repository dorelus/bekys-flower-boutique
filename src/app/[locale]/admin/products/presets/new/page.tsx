import { ArrowLeft } from 'lucide-react'
import { PresetForm } from '@/components/admin'
import { Link } from '@/i18n/navigation'

export default function NewPresetPage() {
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
        <PresetForm mode="create" />
      </div>
    </div>
  )
}
