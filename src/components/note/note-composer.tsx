'use client'

import { useNoteStore } from '@/stores/note-store'
import { TypedNote } from './typed-note'
import { CanvasNote } from './canvas-note'
import { cn } from '@/lib/utils'
import type { NoteMode } from '@/types/note'

type Tab = {
  id: NoteMode
  label: string
}

const TABS: Tab[] = [
  { id: 'none', label: 'No Note' },
  { id: 'typed', label: 'Type Your Note' },
  { id: 'handwritten', label: 'Handwrite It' },
]

export function NoteComposer() {
  const mode = useNoteStore((state) => state.mode)
  const setMode = useNoteStore((state) => state.setMode)
  const clearNote = useNoteStore((state) => state.clearNote)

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
        {TABS.map((tab) => (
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
            <p>No note will be included with your bouquet.</p>
            <p className="text-sm mt-1">
              Select an option above to add a personal message.
            </p>
          </div>
        )}

        {mode === 'typed' && <TypedNote />}

        {mode === 'handwritten' && <CanvasNote />}
      </div>
    </div>
  )
}
