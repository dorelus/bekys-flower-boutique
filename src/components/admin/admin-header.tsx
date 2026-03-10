'use client'

import { Link, usePathname } from '@/i18n/navigation'
import { Menu, ChevronRight, User, LogOut } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'

type AdminHeaderProps = {
  onMenuClick: () => void
}

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const pathname = usePathname()
  const { data: session } = useSession()
  const t = useTranslations('admin')

  // Generate breadcrumbs from pathname
  const getBreadcrumbs = () => {
    const paths = pathname.split('/').filter(Boolean)
    const breadcrumbs: Array<{ label: string; href: string }> = []

    paths.forEach((path, index) => {
      const href = '/' + paths.slice(0, index + 1).join('/')
      let label = path.charAt(0).toUpperCase() + path.slice(1)

      // Handle special cases
      if (path === 'admin') label = t('sidebar.dashboard')
      if (path === 'orders') label = t('sidebar.orders')
      if (path === 'products') label = t('sidebar.products')
      if (path === 'settings') label = t('sidebar.settings')
      if (path === 'categories') label = t('sidebar.categories')
      if (path === 'presets') label = t('sidebar.presets')
      if (path === 'new') label = t('flowerForm.addFlower')
      if (path.startsWith('ord_')) label = t('orderDetail.order')

      breadcrumbs.push({ label, href })
    })

    return breadcrumbs
  }

  const breadcrumbs = getBreadcrumbs()

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800">
      <div className="px-4 lg:px-6 py-4 flex items-center justify-between">
        {/* Left: Menu button (mobile) + Breadcrumbs */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="lg:hidden text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm">
            {breadcrumbs.map((crumb, index) => (
              <div key={crumb.href} className="flex items-center">
                {index > 0 && (
                  <ChevronRight className="h-4 w-4 mx-2 text-slate-600" />
                )}
                {index === breadcrumbs.length - 1 ? (
                  <span className="text-white font-medium">{crumb.label}</span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {crumb.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Right: User info */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
              <User className="h-4 w-4 text-slate-300" />
            </div>
            <span className="text-slate-200">{session?.user?.name || 'Admin'}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => signOut({ callbackUrl: '/' })}
            className="text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <LogOut className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">{t('signOut')}</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
