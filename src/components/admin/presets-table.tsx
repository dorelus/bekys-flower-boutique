'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useAdminStore } from '@/stores/admin-store'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export function PresetsTable() {
  const router = useRouter()
  const { presets, deletePreset } = useAdminStore()
  
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const handleDelete = () => {
    if (deleteConfirm) {
      deletePreset(deleteConfirm)
      setDeleteConfirm(null)
    }
  }

  // Calculate total stems for a preset
  const getTotalStems = (items: { quantity: number }[]) => {
    return items.reduce((sum, item) => sum + item.quantity, 0)
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-white">Preset Bouquets</h2>
        <Link href="/admin/products/presets/new">
          <Button className="bg-pink-600 hover:bg-pink-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Preset
          </Button>
        </Link>
      </div>

      {/* Table */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/50">
                <th className="p-4 text-left text-sm font-medium text-slate-400">Image</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">Name</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">Description</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">Price</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">Flowers</th>
                <th className="p-4 text-left text-sm font-medium text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {presets.map((preset) => (
                <tr key={preset.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                  <td className="p-4">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center">
                      <span className="text-2xl">💐</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-white font-medium">{preset.name}</span>
                  </td>
                  <td className="p-4 max-w-xs">
                    <span className="text-slate-400 text-sm line-clamp-2">
                      {preset.description || 'No description'}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-white font-medium">${preset.price.toFixed(2)}</span>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <span className="text-white">{getTotalStems(preset.items)} stems</span>
                      <div className="text-xs text-slate-500">
                        {preset.items.map((item) => item.flower.name).join(', ')}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => router.push(`/admin/products/presets/${preset.id}`)}
                        className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-700"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setDeleteConfirm(preset.id)}
                        className="h-8 w-8 text-slate-400 hover:text-red-400 hover:bg-slate-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {presets.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    No preset bouquets yet. Create your first preset above.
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
            <DialogTitle className="text-white">Delete Preset</DialogTitle>
            <DialogDescription className="text-slate-400">
              Are you sure you want to delete this preset bouquet? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteConfirm(null)}
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
