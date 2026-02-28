'use client'

import { Instagram } from 'lucide-react'
import Link from 'next/link'

export default function SellerOnboarding() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo/Back */}
        <div className="mb-12">
          <Link href="/home" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back
          </Link>
        </div>

        {/* Headline */}
        <div className="mb-12">
          <h1 className="text-4xl font-light text-foreground mb-3 text-balance">
            Turn your Instagram posts into products
          </h1>
          <p className="text-base text-muted-foreground font-light leading-relaxed">
            Connect your Instagram account and start selling your best content in minutes. No storefront required.
          </p>
        </div>

        {/* Trust indicators */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-3 items-start">
            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-primary">✓</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Fast setup</p>
              <p className="text-xs text-muted-foreground mt-0.5">Connect and publish in under 2 minutes</p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-primary">✓</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Built for creators</p>
              <p className="text-xs text-muted-foreground mt-0.5">Edit directly from your uploads, keep your style</p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-primary">✓</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">No commitment</p>
              <p className="text-xs text-muted-foreground mt-0.5">Try it free, start selling whenever you're ready</p>
            </div>
          </div>
        </div>

        {/* Primary CTA */}
        <button className="w-full px-6 py-3.5 bg-primary text-primary-foreground rounded-lg font-medium transition-all duration-300 hover:bg-primary/90 flex items-center justify-center gap-2 mb-3">
          <Instagram className="w-5 h-5" />
          Connect Instagram
        </button>

        {/* Secondary info */}
        <p className="text-center text-xs text-muted-foreground">
          We'll request permission to see your posts. You're in control of what you publish.
        </p>
      </div>
    </main>
  )
}
