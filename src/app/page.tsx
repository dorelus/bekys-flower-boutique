import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌸</span>
            <span className="font-semibold text-lg text-foreground">
              Beky&apos;s Flower Bootique
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Shop
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Bouquets
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </a>
          </nav>
          <Button variant="outline" size="sm">
            Cart (0)
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 py-16 md:py-24 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              Welcome to{" "}
              <span className="text-primary">Beky&apos;s Flower Bootique</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
              Handcrafted bouquets made with love. Choose from our beautiful
              selection of fresh flowers and create the perfect arrangement for
              any occasion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="text-base">
                Browse Flowers
              </Button>
              <Button variant="outline" size="lg" className="text-base">
                View Bouquets
              </Button>
            </div>
          </div>

          {/* Feature highlights */}
          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-secondary/50">
              <div className="text-3xl">💐</div>
              <h3 className="font-semibold text-foreground">Fresh Daily</h3>
              <p className="text-sm text-muted-foreground">
                Hand-selected flowers delivered fresh every morning
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-secondary/50">
              <div className="text-3xl">✨</div>
              <h3 className="font-semibold text-foreground">Custom Bouquets</h3>
              <p className="text-sm text-muted-foreground">
                Build your own arrangement with your favorite blooms
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-secondary/50">
              <div className="text-3xl">🚚</div>
              <h3 className="font-semibold text-foreground">Same-Day Delivery</h3>
              <p className="text-sm text-muted-foreground">
                Order by 2pm for same-day delivery to your door
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 bg-secondary/30">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Beky&apos;s Flower Bootique. Made with 💕</p>
        </div>
      </footer>
    </div>
  );
}
