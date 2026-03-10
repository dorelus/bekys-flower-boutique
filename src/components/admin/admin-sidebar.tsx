'use client'

import { useState } from 'react'
import { Link, usePathname } from '@/i18n/navigation'
import { LayoutDashboard, Package, ShoppingBag, Settings, ChevronDown, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type NavItem = {
  href: string
  labelKey: string
  icon: React.ComponentType<{ className?: string }>
  subItems?: { href: string; labelKey: string }[]
}

const navItems: NavItem[] = [
  { href: '/admin', labelKey: 'sidebar.dashboard', icon: LayoutDashboard },
  { href: '/admin/orders', labelKey: 'sidebar.orders', icon: Package },
  { 
    href: '/admin/products', 
    labelKey: 'sidebar.products', 
    icon: ShoppingBag,
    subItems: [
      { href: '/admin/products', labelKey: 'sidebar.flowers' },
      { href: '/admin/products/categories', labelKey: 'sidebar.categories' },
      { href: '/admin/products/presets', labelKey: 'sidebar.presets' },
    ],
  },
  { href: '/admin/settings', labelKey: 'sidebar.settings', icon: Settings },
]

type AdminSidebarProps = {
  open?: boolean
  onClose?: () => void
}

export function AdminSidebar({ open = true, onClose }: AdminSidebarProps) {
  const pathname = usePathname()
  const t = useTranslations('admin')
  const [expandedItems, setExpandedItems] = useState<string[]>(['/admin/products'])

  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === '/admin'
    }
    return pathname.startsWith(href)
  }

  const isExactActive = (href: string) => {
    return pathname === href
  }

  const toggleExpand = (href: string) => {
    setExpandedItems((prev) =>
      prev.includes(href) ? prev.filter((h) => h !== href) : [...prev, href]
    )
  }

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transform transition-transform lg:translate-x-0 lg:static',
        open ? 'translate-x-0' : '-translate-x-full'
      )}
    >
      {/* Mobile close button */}
      <div className="lg:hidden absolute right-2 top-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="text-2xl">🌸</span>
          <div>
            <span className="font-semibold text-white block">Beky&apos;s Flowers</span>
            <span className="text-xs text-slate-500 uppercase tracking-wider">{t('title')}</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)
          const hasSubItems = item.subItems && item.subItems.length > 0
          const isExpanded = expandedItems.includes(item.href)

          return (
            <div key={item.href}>
              {hasSubItems ? (
                <>
                  <button
                    onClick={() => toggleExpand(item.href)}
                    className={cn(
                      'w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors',
                      active
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{t(item.labelKey)}</span>
                    </div>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        isExpanded && 'rotate-180'
                      )}
                    />
                  </button>
                  {isExpanded && item.subItems && (
                    <div className="mt-1 ml-4 pl-4 border-l border-slate-700 space-y-1">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          onClick={onClose}
                          className={cn(
                            'block px-4 py-2 rounded-lg text-sm transition-colors',
                            isExactActive(subItem.href)
                              ? 'bg-slate-700/50 text-white'
                              : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
                          )}
                        >
                          {t(subItem.labelKey)}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                    active
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{t(item.labelKey)}</span>
                </Link>
              )}
            </div>
          )
        })}
      </nav>

      {/* Back to Store Link */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <span>← {t('backToSite')}</span>
        </Link>
      </div>
    </aside>
  )
}
