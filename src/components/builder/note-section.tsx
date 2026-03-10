'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, Mail, Check } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useNoteStore } from '@/stores/note-store'
import { NoteComposer } from '@/components/note'
import { cn } from '@/lib/utils'

export function NoteSection() {
  const [isExpanded, setIsExpanded] = useState(false)
  const t = useTranslations('builder')
  const tNote = useTranslations('note')
  const hasNote = useNoteStore((state) => state.hasNote())
  const mode = useNoteStore((state) => state.mode)

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-card">
      {/* Toggle header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          'w-full px-4 py-3 flex items-center justify-between',
          'hover:bg-muted/50 transition-colors',
          isExpanded && 'border-b border-border'
        )}
      >
        <div className="flex items-center gap-2">
          <Mail className="h-5 w-5 text-primary" />
          <span className="font-medium">{t('addNote')}</span>
          <span className="text-lg">💌</span>
          {hasNote && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
              <Check className="h-3 w-3" />
              {mode === 'typed' ? tNote('typed') : tNote('handwritten')}
            </span>
          )}
        </div>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        )}
      </button>

      {/* Expandable content */}
      {isExpanded && (
        <div className="p-4">
          <NoteComposer />
        </div>
      )}
    </div>
  )
}
