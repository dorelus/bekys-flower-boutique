'use client'

import { useState } from 'react'
import { Link } from '@/i18n/navigation'
import { useSession, signOut } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { User, LogOut, Package, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LoginDialog } from './login-dialog'
import { RegisterDialog } from './register-dialog'

export function UserMenu() {
  const { data: session, status } = useSession()
  const t = useTranslations('auth.userMenu')
  const [loginOpen, setLoginOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const isLoading = status === 'loading'
  const isAuthenticated = status === 'authenticated' && session?.user

  if (isLoading) {
    return (
      <div className="w-8 h-8 rounded-full bg-secondary animate-pulse" />
    )
  }

  if (!isAuthenticated) {
    return (
      <>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLoginOpen(true)}
          className="hidden sm:flex"
        >
          <User className="h-4 w-4 mr-2" />
          {t('signIn')}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLoginOpen(true)}
          className="sm:hidden"
        >
          <User className="h-5 w-5" />
          <span className="sr-only">{t('signIn')}</span>
        </Button>

        <LoginDialog
          open={loginOpen}
          onOpenChange={setLoginOpen}
          onSwitchToRegister={() => setRegisterOpen(true)}
        />
        <RegisterDialog
          open={registerOpen}
          onOpenChange={setRegisterOpen}
          onSwitchToLogin={() => setLoginOpen(true)}
        />
      </>
    )
  }

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex items-center gap-2"
      >
        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-sm font-medium text-primary">
            {session.user.name?.[0]?.toUpperCase() || 'U'}
          </span>
        </div>
        <span className="hidden sm:inline text-sm">
          {session.user.name}
        </span>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </Button>

      {menuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setMenuOpen(false)}
          />
          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-1 z-50">
            <div className="px-4 py-2 border-b border-border">
              <p className="text-sm font-medium">{session.user.name}</p>
              <p className="text-xs text-muted-foreground truncate">
                {session.user.email}
              </p>
            </div>
            <Link
              href="/orders"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary transition-colors"
            >
              <Package className="h-4 w-4" />
              {t('myOrders')}
            </Link>
            <button
              onClick={() => {
                setMenuOpen(false)
                signOut({ redirect: false })
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary transition-colors w-full text-left text-destructive"
            >
              <LogOut className="h-4 w-4" />
              {t('signOut')}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
