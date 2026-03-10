'use client'

import { useTranslations } from 'next-intl'
import { useNoteStore } from '@/stores/note-store'
import { cn } from '@/lib/utils'

const MAX_CHARS = 300

export function TypedNote() {
  const t = useTranslations('note')
  const typedText = useNoteStore((state) => state.typedText)
  const setTypedText = useNoteStore((state) => state.setTypedText)

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value
    if (text.length <= MAX_CHARS) {
      setTypedText(text)
    }
  }

  const charCount = typedText.length

  return (
    <div className="space-y-4">
      {/* Textarea */}
      <div className="space-y-2">
        <textarea
          value={typedText}
          onChange={handleChange}
          placeholder={t('placeholder')}
          className={cn(
            'w-full min-h-[120px] p-3 rounded-lg border border-input',
            'bg-background text-foreground resize-none',
            'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
            'placeholder:text-muted-foreground'
          )}
        />
        <div className="flex justify-end">
          <span
            className={cn(
              'text-sm',
              charCount >= MAX_CHARS
                ? 'text-destructive font-medium'
                : 'text-muted-foreground'
            )}
          >
            {t('charCount', { count: charCount, max: MAX_CHARS })}
          </span>
        </div>
      </div>

      {/* Card Preview */}
      {typedText.trim().length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{t('preview')}</p>
          <div
            className={cn(
              'relative bg-[#fdf8f3] border border-amber-200/50 rounded-lg',
              'p-6 shadow-sm max-w-sm mx-auto'
            )}
          >
            {/* Decorative heart */}
            <div className="absolute top-3 left-3 text-rose-400 text-lg">
              ❤
            </div>

            {/* Decorative flower */}
            <div className="absolute bottom-2 right-2 text-rose-300/60 text-2xl">
              🌸
            </div>

            {/* Message text */}
            <div
              className="pt-4 pb-6 px-2 min-h-[80px]"
              style={{
                fontFamily: "'Georgia', 'Times New Roman', serif",
                fontStyle: 'italic',
              }}
            >
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap break-words">
                {typedText}
              </p>
            </div>

            {/* Signature area */}
            <div
              className="text-right text-gray-500 text-sm"
              style={{
                fontFamily: "'Georgia', 'Times New Roman', serif",
                fontStyle: 'italic',
              }}
            >
              {t('withLove')}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
