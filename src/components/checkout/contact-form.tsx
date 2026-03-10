'use client'

import { useTranslations } from 'next-intl'
import { Input } from '@/components/ui/input'

type ContactFormProps = {
  email: string
  onEmailChange: (email: string) => void
  error?: string
  disabled?: boolean
}

export function ContactForm({
  email,
  onEmailChange,
  error,
  disabled,
}: ContactFormProps) {
  const t = useTranslations('checkout')

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="contact-email" className="text-sm font-medium">
          {t('contact.emailAddress')} <span className="text-destructive">*</span>
        </label>
        <Input
          id="contact-email"
          type="email"
          placeholder={t('contact.emailPlaceholder')}
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          disabled={disabled}
          className={error ? 'border-destructive' : ''}
        />
        {error ? (
          <p className="text-sm text-destructive">{error}</p>
        ) : (
          <p className="text-xs text-muted-foreground">
            {t('contact.emailHelper')}
          </p>
        )}
      </div>
    </div>
  )
}
