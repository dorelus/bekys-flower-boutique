import { Link } from '@/i18n/navigation'
import { ProductsTable } from '@/components/admin'

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <p className="text-slate-400">Manage your flower inventory</p>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex gap-4 border-b border-slate-700 pb-4">
        <Link
          href="/admin/products"
          className="text-white font-medium border-b-2 border-pink-500 pb-2"
        >
          Flowers
        </Link>
        <Link
          href="/admin/products/categories"
          className="text-slate-400 hover:text-white transition-colors pb-2"
        >
          Categories
        </Link>
        <Link
          href="/admin/products/presets"
          className="text-slate-400 hover:text-white transition-colors pb-2"
        >
          Presets
        </Link>
      </div>

      <ProductsTable />
    </div>
  )
}
