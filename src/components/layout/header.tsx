"use client"

import { useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { Menu, ShoppingBag, Package, Settings, Check } from "lucide-react"
import { useSession } from "next-auth/react"
import { useHydratedCart } from "@/stores/cart-store"
import { useHydratedCurrency, type Currency } from "@/stores/currency-store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CartSheet, CartSheetTrigger } from "@/components/cart"
import { UserMenu, LoginDialog, RegisterDialog } from "@/components/auth"
import { isAdminEmail } from "@/lib/auth"
import { Link, usePathname, useRouter } from "@/i18n/navigation"
import { locales, type Locale } from "@/i18n/config"

const localeConfig: Record<Locale, { label: string; flag: string }> = {
  ro: { label: "Română", flag: "🇷🇴" },
  en: { label: "English", flag: "🇬🇧" },
}

const currencies: Currency[] = ['RON', 'USD']

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cartSheetOpen, setCartSheetOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)
  const { totalItems, hydrated } = useHydratedCart()
  const { currency, setCurrency, hydrated: currencyHydrated } = useHydratedCurrency()
  const { data: session, status } = useSession()
  const locale = useLocale() as Locale
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations()

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/shop", label: t("nav.shop") },
    { href: "/custom", label: t("nav.customBouquet") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ] as const

  const isAuthenticated = status === 'authenticated' && session?.user
  const isAdmin = isAuthenticated && session.user.email && isAdminEmail(session.user.email)

  const handleLocaleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale })
  }

  const handleCurrencyChange = (newCurrency: Currency) => {
    setCurrency(newCurrency)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <span className="text-2xl">🌸</span>
          <span className="font-semibold text-lg text-foreground">
            {t("common.brandName")}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin"
              className="text-sm text-primary font-medium hover:text-primary/80 transition-colors flex items-center gap-1"
            >
              <Settings className="h-3.5 w-3.5" />
              {t("nav.admin")}
            </Link>
          )}
        </nav>

        {/* Right side: Language Switcher + Currency Toggle + User Menu + Cart + Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Language Switcher - Desktop */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-1.5 px-2">
                <span className="text-base">{localeConfig[locale].flag}</span>
                <span className="text-sm font-medium">{locale.toUpperCase()}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {locales.map((loc) => (
                <DropdownMenuItem
                  key={loc}
                  onClick={() => handleLocaleChange(loc)}
                  className="flex items-center gap-2"
                >
                  <span className="text-base">{localeConfig[loc].flag}</span>
                  <span>{localeConfig[loc].label}</span>
                  {locale === loc && <Check className="h-4 w-4 ml-auto text-primary" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Currency Toggle - Desktop */}
          <div className="hidden md:flex items-center border rounded-md overflow-hidden">
            {currencies.map((curr) => (
              <button
                key={curr}
                onClick={() => handleCurrencyChange(curr)}
                className={`px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  currencyHydrated && currency === curr
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {curr}
              </button>
            ))}
          </div>

          {/* User Menu - Desktop */}
          <div className="hidden md:block">
            <UserMenu />
          </div>

          {/* Cart Icon - opens CartSheet */}
          <CartSheetTrigger onClick={() => setCartSheetOpen(true)} />
          <CartSheet open={cartSheetOpen} onOpenChange={setCartSheetOpen} />

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">{t("nav.openMenu")}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[350px]">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <span className="text-xl">🌸</span>
                  <span>{t("nav.menu")}</span>
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg text-foreground hover:text-primary transition-colors py-2 border-b border-border/50"
                  >
                    {link.label}
                  </Link>
                ))}
                
                {/* Auth links for mobile */}
                {isAuthenticated ? (
                  <>
                    <Link
                      href="/orders"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 text-lg text-foreground hover:text-primary transition-colors py-2 border-b border-border/50"
                    >
                      <Package className="h-5 w-5" />
                      <span>{t("nav.myOrders")}</span>
                    </Link>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 text-lg text-primary font-medium hover:text-primary/80 transition-colors py-2 border-b border-border/50"
                      >
                        <Settings className="h-5 w-5" />
                        <span>{t("nav.adminPanel")}</span>
                      </Link>
                    )}
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false)
                      setLoginOpen(true)
                    }}
                    className="flex items-center gap-2 text-lg text-foreground hover:text-primary transition-colors py-2 border-b border-border/50 text-left"
                  >
                    {t("nav.signIn")}
                  </button>
                )}
                
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setCartSheetOpen(true)
                  }}
                  className="flex items-center gap-2 text-lg text-foreground hover:text-primary transition-colors py-2 border-b border-border/50 text-left"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span>{t("nav.cart")}</span>
                  {hydrated && totalItems > 0 && (
                    <Badge className="ml-auto">{totalItems}</Badge>
                  )}
                </button>

                {/* Language Switcher - Mobile */}
                <div className="flex items-center gap-2 py-2 border-b border-border/50">
                  <span className="text-lg text-foreground">{t("nav.language")}:</span>
                  <div className="ml-auto flex gap-2">
                    {locales.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          handleLocaleChange(loc)
                          setMobileMenuOpen(false)
                        }}
                        className={`flex items-center gap-1 px-2.5 py-1.5 text-sm rounded transition-colors ${
                          locale === loc
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        <span>{localeConfig[loc].flag}</span>
                        <span>{loc.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Currency Toggle - Mobile */}
                <div className="flex items-center gap-2 py-2 border-b border-border/50">
                  <span className="text-lg text-foreground">{t("nav.currency")}:</span>
                  <div className="ml-auto flex gap-2">
                    {currencies.map((curr) => (
                      <button
                        key={curr}
                        onClick={() => handleCurrencyChange(curr)}
                        className={`px-3 py-1.5 text-sm rounded transition-colors ${
                          currencyHydrated && currency === curr
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Login/Register Dialogs for mobile */}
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
    </header>
  )
}
