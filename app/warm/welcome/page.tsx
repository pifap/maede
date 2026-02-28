import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function WarmWelcomePage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-12">
        {/* Logo / Brand */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto bg-accent rounded-full" />
          <h1 className="text-3xl font-light tracking-tight text-foreground">Luxe</h1>
          <p className="text-sm text-muted-foreground">Discover extraordinary products</p>
        </div>

        {/* Main Headline */}
        <div className="space-y-4 text-center">
          <h2 className="text-4xl font-light leading-tight text-foreground text-balance">
            Discover extraordinary products from creators you love
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            A curated marketplace where artisans, designers, and independent brands share their craft. Beautiful, trusted, built for explorers.
          </p>
        </div>

        {/* Hero Visual */}
        <div className="h-64 bg-muted rounded-2xl border border-border flex items-center justify-center">
          <p className="text-muted-foreground text-sm">Product gallery hero image</p>
        </div>

        {/* CTAs */}
        <div className="space-y-3">
          <Link
            href="/warm/feed"
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-foreground text-background rounded-lg font-medium hover:bg-muted-foreground transition-colors"
          >
            Continue Browsing
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/warm/signup"
            className="w-full flex items-center justify-center px-6 py-3.5 bg-background border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors"
          >
            Sign Up / Log In
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="pt-8 border-t border-border space-y-3 text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Trusted by thousands of creators</p>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <span className="text-sm">★★★★★</span>
            <span className="text-xs">4.9 out of 5</span>
          </div>
        </div>
      </div>
    </main>
  )
}
