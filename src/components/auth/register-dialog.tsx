'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

type RegisterDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
  onSwitchToLogin?: () => void
  /** Pre-fill email for post-checkout account creation */
  initialEmail?: string
}

export function RegisterDialog({
  open,
  onOpenChange,
  onSuccess,
  onSwitchToLogin,
  initialEmail = '',
}: RegisterDialogProps) {
  const t = useTranslations('auth.register')
  const [name, setName] = useState('')
  const [email, setEmail] = useState(initialEmail)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Update email if initialEmail changes
  useState(() => {
    if (initialEmail) {
      setEmail(initialEmail)
    }
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // TODO: Implement actual registration when database is available
    // For now, we just show a success message and sign in with mock credentials
    // In production, this would:
    // 1. Call an API route to create the user in the database
    // 2. Sign the user in automatically

    try {
      // Simulate registration delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      // For demo purposes, if the user tries to register with the mock email,
      // sign them in directly
      if (email === 'beky@flowers.com' && password === 'password123') {
        const result = await signIn('credentials', {
          email,
          password,
          redirect: false,
        })

        if (result?.error) {
          setError(t('errorFailed'))
        } else {
          onOpenChange(false)
          setName('')
          setEmail('')
          setPassword('')
          onSuccess?.()
        }
      } else {
        // For any other email, show that registration would work
        // but we can't actually store it without a database
        setError(t('errorDemo'))
      }
    } catch {
      setError(t('errorGeneric'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-xl">🌸</span>
            {t('title')}
          </DialogTitle>
          <DialogDescription>
            {t('description')}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <label htmlFor="register-name" className="text-sm font-medium">
              {t('nameLabel')}
            </label>
            <Input
              id="register-name"
              type="text"
              placeholder={t('namePlaceholder')}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="register-email" className="text-sm font-medium">
              {t('emailLabel')}
            </label>
            <Input
              id="register-email"
              type="email"
              placeholder={t('emailPlaceholder')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="register-password" className="text-sm font-medium">
              {t('passwordLabel')}
            </label>
            <Input
              id="register-password"
              type="password"
              placeholder={t('passwordPlaceholder')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              disabled={loading}
            />
            <p className="text-xs text-muted-foreground">
              {t('passwordHint')}
            </p>
          </div>

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t('submitting')}
              </>
            ) : (
              t('submit')
            )}
          </Button>

          <p className="text-sm text-center text-muted-foreground">
            {t('hasAccount')}{' '}
            <button
              type="button"
              onClick={() => {
                onOpenChange(false)
                onSwitchToLogin?.()
              }}
              className="text-primary hover:underline"
            >
              {t('signIn')}
            </button>
          </p>
        </form>
      </DialogContent>
    </Dialog>
  )
}
