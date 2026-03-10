import { Link } from "@/i18n/navigation"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/custom", label: "Custom Bouquet" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-secondary/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌸</span>
              <span className="font-semibold text-lg text-foreground">
                Beky&apos;s Flower Boutique
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Handcrafted bouquets made with love. Fresh flowers delivered to your door, or build your own custom arrangement.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact Us</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">Email:</span>{" "}
                hello@bekysflowers.com
              </p>
              <p>
                <span className="font-medium text-foreground">Phone:</span>{" "}
                (555) 123-4567
              </p>
              <p>
                <span className="font-medium text-foreground">Address:</span>{" "}
                123 Bloom Street<br />
                Flower City, FC 12345
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Beky&apos;s Flower Boutique. Made with 💕</p>
        </div>
      </div>
    </footer>
  )
}
