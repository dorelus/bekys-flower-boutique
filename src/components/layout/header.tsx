"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, ShoppingBag, Package, Settings } from "lucide-react"
import { useSession } from "next-auth/react"
import { useHydratedCart } from "@/stores/cart-store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { CartSheet, CartSheetTrigger } from "@/components/cart"
import { UserMenu, LoginDialog, RegisterDialog } from "@/components/auth"
import { isAdminEmail } from "@/lib/auth"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/custom", label: "Custom Bouquet" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cartSheetOpen, setCartSheetOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)
  const { totalItems, hydrated } = useHydratedCart()
  const { data: session, status } = useSession()

  const isAuthenticated = status === 'authenticated' && session?.user
  const isAdmin = isAuthenticated && session.user.email && isAdminEmail(session.user.email)

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <span className="text-2xl">🌸</span>
          <span className="font-semibold text-lg text-foreground">
            Beky&apos;s Flower Bootique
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
              Admin
            </Link>
          )}
        </nav>

        {/* Right side: User Menu + Cart + Mobile Menu */}
        <div className="flex items-center gap-2">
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
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[350px]">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <span className="text-xl">🌸</span>
                  <span>Menu</span>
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
                      <span>My Orders</span>
                    </Link>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 text-lg text-primary font-medium hover:text-primary/80 transition-colors py-2 border-b border-border/50"
                      >
                        <Settings className="h-5 w-5" />
                        <span>Admin Panel</span>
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
                    Sign In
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
                  <span>Cart</span>
                  {hydrated && totalItems > 0 && (
                    <Badge className="ml-auto">{totalItems}</Badge>
                  )}
                </button>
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
