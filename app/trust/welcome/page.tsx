import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function TrustWelcomePage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-12">
        {/* Logo / Brand */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto bg-accent rounded-full" />
          <h1 className="text-3xl font-light tracking-tight text-foreground">Luxe</h1>
          <p className="text-sm text-muted-foreground">Trusted marketplace</p>
        </div>

        {/* Main Headline */}
        <div className="space-y-4 text-center">
          <h2 className="text-4xl font-light leading-tight text-foreground text-balance">
            Shop with confidence. Quality products, verified sellers.
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Every product verified. Every seller trusted. Every purchase protected. Your marketplace for quality goods from creators worldwide.
          </p>
        </div>

        {/* Hero Visual */}
        <div className="h-64 bg-muted rounded-2xl border border-border flex items-center justify-center">
          <p className="text-muted-foreground text-sm">Product gallery hero image</p>
        </div>

        {/* CTAs */}
        <div className="space-y-3">
          <Link
            href="/trust/feed"
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-foreground text-background rounded-lg font-medium hover:bg-muted-foreground transition-colors"
          >
            Continue Browsing
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/trust/signup"
            className="w-full flex items-center justify-center px-6 py-3.5 bg-background border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors"
          >
            Sign Up / Log In
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="pt-8 border-t border-border space-y-3 text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Verified & Trusted Sellers</p>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <span className="text-sm">★★★★★</span>
            <span className="text-xs">500K+ Happy Buyers</span>
          </div>
        </div>
      </div>
    </main>
  )
}
