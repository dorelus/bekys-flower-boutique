import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CustomPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="text-6xl">✨</div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          Custom Bouquet Builder Coming Soon
        </h1>
        <p className="text-lg text-muted-foreground">
          Soon you&apos;ll be able to design your own perfect bouquet — choosing your favorite flowers, colors, and arrangements.
        </p>
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  )
}
