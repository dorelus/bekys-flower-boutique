'use client'

import { useTranslations } from 'next-intl'
import { useNoteStore } from '@/stores/note-store'
import { TypedNote } from './typed-note'
import { CanvasNote } from './canvas-note'
import { cn } from '@/lib/utils'
import type { NoteMode } from '@/types/note'

type Tab = {
  id: NoteMode
  label: string
}

export function NoteComposer() {
  const t = useTranslations('note')
  const mode = useNoteStore((state) => state.mode)
  const setMode = useNoteStore((state) => state.setMode)
  const clearNote = useNoteStore((state) => state.clearNote)

  const tabs: Tab[] = [
    { id: 'none', label: t('noNote') },
    { id: 'typed', label: t('typeYourNote') },
    { id: 'handwritten', label: t('handwriteIt') },
  ]

  const handleTabChange = (newMode: NoteMode) => {
    if (newMode === 'none') {
      clearNote()
    } else {
      setMode(newMode)
    }
  }

  return (
    <div className="space-y-4">
      {/* Tab buttons */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-all',
              mode === tab.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="min-h-[200px]">
        {mode === 'none' && (
          <div className="text-center py-8 text-muted-foreground">
            <p className="text-2xl mb-2">💌</p>
            <p>{t('noNoteMessage')}</p>
            <p className="text-sm mt-1">
              {t('selectOption')}
            </p>
          </div>
        )}

        {mode === 'typed' && <TypedNote />}

        {mode === 'handwritten' && <CanvasNote />}
      </div>
    </div>
  )
}
