'use client'

import { useState } from 'react'
import { Link, useRouter } from '@/i18n/navigation'
import { Plus, Pencil, Trash2, Search, Filter, Check } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useAdminStore } from '@/stores/admin-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { formatPrice } from '@/lib/format'

export function ProductsTable() {
  const router = useRouter()
  const t = useTranslations('admin')
  const { flowers, categories, toggleFlowerStock, bulkToggleStock, deleteFlower } = useAdminStore()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  // Filter flowers
  const filteredFlowers = flowers.filter((flower) => {
    const matchesSearch = flower.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || flower.categoryId === categoryFilter
    return matchesSearch && matchesCategory
  })

  // Toggle selection
  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  // Select/deselect all visible
  const toggleAll = () => {
    if (selectedIds.length === filteredFlowers.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(filteredFlowers.map((f) => f.id))
    }
  }

  // Bulk actions
  const handleBulkInStock = () => {
    bulkToggleStock(selectedIds, true)
    setSelectedIds([])
  }

  const handleBulkOutOfStock = () => {
    bulkToggleStock(selectedIds, false)
    setSelectedIds([])
  }

  // Delete
  const confirmDelete = (id: string) => {
    setDeleteConfirm(id)
  }

  const handleDelete = () => {
    if (deleteConfirm) {
      deleteFlower(deleteConfirm)
      setDeleteConfirm(null)
    }
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-1 gap-4 w-full sm:w-auto">
          {/* Search */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder={t('productsTable.searchFlowers')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
            />
          </div>

          {/* Category filter */}
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[160px] bg-slate-800 border-slate-700 text-white">
              <Filter className="h-4 w-4 mr-2 text-slate-400" />
              <SelectValue placeholder={t('productsTable.category')} />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-700">
              <SelectItem value="all" className="text-white focus:bg-slate-700 focus:text-white">
                {t('productsTable.allCategories')}
              </SelectItem>
              {categories.map((cat) => (
                <SelectItem
                  key={cat.id}
                  value={cat.id}
                  className="text-white focus:bg-slate-700 focus:text-white"
                >
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Add button */}
        <Link href="/admin/products/new">
          <Button className="bg-pink-600 hover:bg-pink-700">
            <Plus className="h-4 w-4 mr-2" />
            {t('productsPage.addFlower')}
          </Button>
        </Link>
      </div>

      {/* Bulk actions */}
      {selectedIds.length > 0 && (
        <div className="flex items-center gap-4 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
          <span className="text-sm text-slate-300">
            {t('productsTable.selected', { count: selectedIds.length })}
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={handleBulkInStock}
            className="border-green-500/50 text-green-400 hover:bg-green-500/10 hover:text-green-300"
          >
            {t('productsTable.markInStock')}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleBulkOutOfStock}
            className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:text-red-300"
          >
            {t('productsTable.markOutOfStock')}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setSelectedIds([])}
            className="text-slate-400 hover:text-white"
          >
            {t('productsTable.clearSelection')}
          </Button>
        </div>
      )}

      {/* Table */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/50">
                <th className="p-4 text-left">
                  <button
                    onClick={toggleAll}
                    className={`w-5 h-5 rounded border transition-colors flex items-center justify-center ${
                      selectedIds.length === filteredFlowers.length && filteredFlowers.length > 0
                        ? 'bg-pink-600 border-pink-600'
                        : 'border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    {selectedIds.length === filteredFlowers.length && filteredFlowers.length > 0 && (
                      <Check className="h-3 w-3 text-white" />
                    )}
                  </button>
                </th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">{t('productsTable.image')}</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">{t('productsTable.name')}</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">{t('productsTable.category')}</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">{t('productsTable.price')}</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">{t('productsTable.colors')}</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">{t('productsTable.stock')}</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">{t('productsTable.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredFlowers.map((flower) => (
                <tr key={flower.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                  <td className="p-4">
                    <button
                      onClick={() => toggleSelection(flower.id)}
                      className={`w-5 h-5 rounded border transition-colors flex items-center justify-center ${
                        selectedIds.includes(flower.id)
                          ? 'bg-pink-600 border-pink-600'
                          : 'border-slate-600 hover:border-slate-500'
                      }`}
                    >
                      {selectedIds.includes(flower.id) && (
                        <Check className="h-3 w-3 text-white" />
                      )}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center">
                      <span className="text-lg">🌸</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-white font-medium">{flower.name}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-slate-300">{flower.category.name}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-slate-300">{formatPrice(flower.basePrice)}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-1">
                      {flower.colors.slice(0, 4).map((fc) => (
                        <div
                          key={fc.colorId}
                          className="w-5 h-5 rounded-full border border-slate-600"
                          style={{ backgroundColor: fc.color.hex }}
                          title={fc.color.name}
                        />
                      ))}
                      {flower.colors.length > 4 && (
                        <span className="text-xs text-slate-500 ml-1">
                          +{flower.colors.length - 4}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleFlowerStock(flower.id)}
                      className={`relative w-10 h-5 rounded-full transition-colors ${
                        flower.inStock ? 'bg-green-500' : 'bg-slate-600'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                          flower.inStock ? 'left-5' : 'left-0.5'
                        }`}
                      />
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => router.push(`/admin/products/${flower.id}`)}
                        className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-700"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => confirmDelete(flower.id)}
                        className="h-8 w-8 text-slate-400 hover:text-red-400 hover:bg-slate-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredFlowers.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500">
                    {t('productsTable.noFlowers')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete confirmation dialog */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent className="bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">{t('productsTable.deleteFlower')}</DialogTitle>
            <DialogDescription className="text-slate-400">
              {t('productsTable.confirmDelete')}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteConfirm(null)}
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              {t('statusUpdate.cancel')}
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              {t('productsTable.delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
