'use client'

import { useTranslations } from 'next-intl'
import { useNoteStore } from '@/stores/note-store'
import { cn } from '@/lib/utils'

export function CardPreview() {
  const t = useTranslations('note')
  const mode = useNoteStore((state) => state.mode)
  const typedText = useNoteStore((state) => state.typedText)
  const canvasDataUrl = useNoteStore((state) => state.canvasDataUrl)

  const hasContent =
    (mode === 'typed' && typedText.trim().length > 0) ||
    (mode === 'handwritten' && canvasDataUrl)

  if (!hasContent) {
    return null
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-muted-foreground">{t('cardPreview')}</p>
      <div
        className={cn(
          'relative bg-[#fdf8f3] border border-amber-200/50 rounded-lg',
          'shadow-md overflow-hidden',
          'max-w-xs mx-auto'
        )}
      >
        {/* Decorative flower in corner */}
        <div className="absolute top-2 right-2 text-rose-300/70 text-xl">
          🌸
        </div>

        <div className="p-4">
          {/* Typed note */}
          {mode === 'typed' && typedText.trim().length > 0 && (
            <div
              className="min-h-[100px] pt-2"
              style={{
                fontFamily: "'Georgia', 'Times New Roman', serif",
                fontStyle: 'italic',
              }}
            >
              <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap break-words">
                {typedText}
              </p>
            </div>
          )}

          {/* Handwritten note */}
          {mode === 'handwritten' && canvasDataUrl && (
            <div className="min-h-[100px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={canvasDataUrl}
                alt={t('handwrittenAlt')}
                className="w-full h-auto rounded"
              />
            </div>
          )}
        </div>

        {/* Bottom decorative element */}
        <div className="absolute bottom-1 left-2 text-rose-300/50 text-sm">
          ❤
        </div>
      </div>
    </div>
  )
}
