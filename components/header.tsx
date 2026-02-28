'use client'

import { Search, User, ShoppingBag, Menu } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-light tracking-wider text-foreground">
              Luxe
            </span>
          </div>

          {/* Search - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-12">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products, creators..."
                className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>
          </div>

          {/* Navigation and Icons */}
          <div className="flex items-center gap-6">
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex gap-8">
              <a href="#" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
                Discover
              </a>
              <a href="#" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
                Curated
              </a>
              <a href="#" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
                Creators
              </a>
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                <User className="w-5 h-5 text-foreground" />
              </button>
              <button className="p-2 hover:bg-secondary rounded-lg transition-colors relative">
                <ShoppingBag className="w-5 h-5 text-foreground" />
                <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              <button 
                className="lg:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu className="w-5 h-5 text-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="lg:hidden pb-4 flex flex-col gap-3">
            <a href="#" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
              Discover
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
              Curated
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
              Creators
            </a>
            <div className="relative w-full mt-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
