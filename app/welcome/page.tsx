'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function WelcomePage() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  return (
    <main className="relative w-full h-screen overflow-hidden bg-background flex flex-col">
      {/* Background Hero - Image/Video Container */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-muted via-background to-muted">
          {/* Simulated product showcase background */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full relative overflow-hidden">
              {/* Large product imagery placeholder */}
              <div className="w-full h-full bg-gradient-to-br from-[#f5f3f0] via-[#faf8f6] to-[#f0ede8] flex items-center justify-center relative">
                {/* Subtle decorative elements showing products */}
                <div className="absolute top-12 right-20 w-64 h-96 rounded-3xl bg-gradient-to-br from-white to-[#f9f7f4] shadow-2xl transform -rotate-6 opacity-80" />
                <div className="absolute bottom-20 left-10 w-72 h-80 rounded-3xl bg-gradient-to-br from-[#fdfcfb] to-[#f5f2ed] shadow-2xl transform rotate-3 opacity-75" />
                <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-56 h-72 rounded-2xl bg-white shadow-xl opacity-70" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 sm:px-8 text-center">
        {/* Logo/Brand Mark */}
        <div className="mb-12 sm:mb-16">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight text-foreground">
            Luxe
          </h1>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
        </div>

        {/* Headline */}
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-light text-foreground mb-8 sm:mb-12 max-w-2xl leading-relaxed text-balance">
          Discover extraordinary products from creators you love.
        </h2>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto justify-center mt-8">
          {/* Primary Button */}
          <Link
            href="/home"
            className="group px-8 sm:px-10 py-3.5 sm:py-4 bg-foreground text-background font-medium rounded-lg transition-all duration-300 hover:shadow-lg active:scale-95 flex items-center justify-center gap-2 text-center"
          >
            Continue Browsing
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Secondary Button */}
          <Link
            href="/signup"
            className="px-8 sm:px-10 py-3.5 sm:py-4 bg-card border-2 border-foreground text-foreground font-medium rounded-lg transition-all duration-300 hover:bg-muted active:scale-95 text-center"
          >
            Sign Up / Log In
          </Link>
        </div>

        {/* Subtle footer text */}
        <p className="absolute bottom-8 left-0 right-0 text-center text-sm text-muted-foreground px-6">
          Explore thousands of curated collections
        </p>
      </div>
    </main>
  )
}
