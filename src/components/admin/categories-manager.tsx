'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Plus, Pencil, Trash2, Check, X, AlertTriangle } from 'lucide-react'
import { useAdminStore } from '@/stores/admin-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function CategoriesManager() {
  const t = useTranslations('admin.categories')
  const { categories, addCategory, updateCategory, deleteCategory } = useAdminStore()
  
  const [newCategoryName, setNewCategoryName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState('')
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCategoryName.trim()) return
    addCategory(newCategoryName.trim())
    setNewCategoryName('')
  }

  const startEditing = (id: string, name: string) => {
    setEditingId(id)
    setEditingName(name)
  }

  const saveEdit = () => {
    if (editingId && editingName.trim()) {
      updateCategory(editingId, editingName.trim())
    }
    setEditingId(null)
    setEditingName('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditingName('')
  }

  const handleDelete = () => {
    if (!deleteConfirm) return
    
    const success = deleteCategory(deleteConfirm)
    if (!success) {
      setDeleteError(t('cannotDelete'))
    } else {
      setDeleteConfirm(null)
      setDeleteError(null)
    }
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">{t('title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add new category */}
        <form onSubmit={handleAddCategory} className="flex gap-2">
          <Input
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder={t('namePlaceholder')}
            className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
          />
          <Button type="submit" className="bg-pink-600 hover:bg-pink-700">
            <Plus className="h-4 w-4 mr-2" />
            {t('add')}
          </Button>
        </form>

        {/* Categories list */}
        <div className="space-y-2">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700"
            >
              {editingId === category.id ? (
                <div className="flex items-center gap-2 flex-1">
                  <Input
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    className="bg-slate-800 border-slate-600 text-white"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit()
                      if (e.key === 'Escape') cancelEdit()
                    }}
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={saveEdit}
                    className="h-8 w-8 text-green-400 hover:text-green-300 hover:bg-slate-700"
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={cancelEdit}
                    className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <span className="text-white font-medium">{category.name}</span>
                    <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">
                      {category._count.flowers === 1 
                        ? t('flowerCount', { count: category._count.flowers })
                        : t('flowerCountPlural', { count: category._count.flowers })}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => startEditing(category.id, category.name)}
                      className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-700"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setDeleteConfirm(category.id)}
                      className="h-8 w-8 text-slate-400 hover:text-red-400 hover:bg-slate-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </>
              )}
            </div>
          ))}

          {categories.length === 0 && (
            <p className="text-center text-slate-500 py-4">
              {t('noCategories')}
            </p>
          )}
        </div>

        {/* Note about persistence */}
        <p className="text-xs text-slate-500 border-t border-slate-700 pt-4">
          {t('persistenceNote')}
        </p>
      </CardContent>

      {/* Delete confirmation dialog */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => { setDeleteConfirm(null); setDeleteError(null); }}>
        <DialogContent className="bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">{t('deleteCategory')}</DialogTitle>
            <DialogDescription className="text-slate-400">
              {deleteError ? (
                <div className="flex items-start gap-2 text-amber-400 mt-2">
                  <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <span>{deleteError}</span>
                </div>
              ) : (
                t('confirmDelete')
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => { setDeleteConfirm(null); setDeleteError(null); }}
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              {deleteError ? t('close') : t('cancel')}
            </Button>
            {!deleteError && (
              <Button
                variant="destructive"
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700"
              >
                {t('delete')}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
