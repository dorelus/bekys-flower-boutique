import { PresetsTable } from '@/components/admin'

export default function PresetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <p className="text-slate-400">Manage preset bouquets</p>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex gap-4 border-b border-slate-700 pb-4">
        <a
          href="/admin/products"
          className="text-slate-400 hover:text-white transition-colors pb-2"
        >
          Flowers
        </a>
        <a
          href="/admin/products/categories"
          className="text-slate-400 hover:text-white transition-colors pb-2"
        >
          Categories
        </a>
        <a
          href="/admin/products/presets"
          className="text-white font-medium border-b-2 border-pink-500 pb-2"
        >
          Presets
        </a>
      </div>

      <PresetsTable />
    </div>
  )
}
