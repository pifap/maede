'use client'

import { Play } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden bg-secondary">
      {/* Background Image/Video placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-background/20">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-full bg-gradient-to-r from-muted via-primary/5 to-muted opacity-40" />
        </div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-foreground">
            Curated Beauty <br className="hidden sm:inline" />
            <span className="font-normal">Meets Culture</span>
          </h1>
          
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover exceptional products from independent creators and luxury brands. Every item tells a story.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Explore Now
            </button>
            <button className="flex items-center gap-2 px-8 py-3 bg-secondary border border-border rounded-lg font-medium text-foreground hover:bg-muted transition-colors">
              <Play className="w-4 h-4" />
              Watch Collection
            </button>
          </div>
        </div>
      </div>

      {/* Accent element */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl transform translate-x-32 translate-y-32" />
    </section>
  )
}
