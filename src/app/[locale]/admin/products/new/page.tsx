import { Link } from '@/i18n/navigation'
import { ArrowLeft } from 'lucide-react'
import { FlowerForm } from '@/components/admin'

export default function NewFlowerPage() {
  return (
    <div className="space-y-6">
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Link>

      <div className="max-w-2xl">
        <FlowerForm mode="create" />
      </div>
    </div>
  )
}
