'use client'

import { useState } from 'react'

export default function ThemesPage() {
  const [copiedColor, setCopiedColor] = useState<string | null>(null)

  const copyToClipboard = (value: string) => {
    navigator.clipboard.writeText(value)
    setCopiedColor(value)
    setTimeout(() => setCopiedColor(null), 2000)
  }

  const colorSchemes = [
    {
      name: 'Quiet Commerce',
      description: 'Social-first, purchase-friendly (RECOMMENDED)',
      recommended: true,
      colors: [
        { role: 'App Background', name: 'Soft Off-White', hex: '#F4F4F6' },
        { role: 'Card Background', name: 'Pure White', hex: '#FFFFFF' },
        { role: 'Primary Text', name: 'Near-Black', hex: '#111111' },
        { role: 'Secondary Text', name: 'Muted Gray', hex: '#6B7280' },
        { role: 'Dividers', name: 'Hairline Gray', hex: '#E5E7EB' },
        { role: 'Primary Action', name: 'Charcoal Black', hex: '#111111' },
        { role: 'Secondary Action', name: 'Soft Gray Outline', hex: '#D1D5DB' },
        { role: 'Price Highlight', name: 'Deep Green', hex: '#14532D' },
        { role: 'Rating Stars', name: 'Warm Gold', hex: '#F5C451' },
      ],
      file: 'globals.css',
      effects: ['Encourages scrolling', 'Builds trust', 'Makes purchases feel intentional', 'Lets product images drive emotion'],
    },
    {
      name: 'Warm Editorial',
      description: 'Magazine-like, lifestyle-focused',
      recommended: false,
      colors: [
        { role: 'App Background', name: 'Warm White', hex: '#FAF9F7' },
        { role: 'Card Background', name: 'Pure White', hex: '#FFFFFF' },
        { role: 'Primary Text', name: 'Near-Black', hex: '#111111' },
        { role: 'Secondary Text', name: 'Muted Gray', hex: '#6B7280' },
        { role: 'Accent', name: 'Muted Brown', hex: '#8B6F5C' },
        { role: 'Price Highlight', name: 'Olive Green', hex: '#6B7C5A' },
      ],
      file: 'globals-warm.css',
      effects: ['Feels like a magazine', 'Great for fashion/decor/lifestyle', 'Slightly slower conversions', 'Encourages longer browsing'],
    },
    {
      name: 'Trust & Utility',
      description: 'Reliable, professional marketplace feel',
      recommended: false,
      colors: [
        { role: 'App Background', name: 'Neutral Off-White', hex: '#F4F4F6' },
        { role: 'Card Background', name: 'Pure White', hex: '#FFFFFF' },
        { role: 'Primary Text', name: 'Near-Black', hex: '#111111' },
        { role: 'Secondary Text', name: 'Muted Gray', hex: '#6B7280' },
        { role: 'Primary Action', name: 'Deep Navy', hex: '#0F172A' },
        { role: 'Accent', name: 'Blue-Gray', hex: '#64748B' },
      ],
      file: 'globals-trust.css',
      effects: ['Higher perceived reliability', 'Professional utility feel', 'Slightly less playful', 'Perfect for electronics & tools'],
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-light tracking-tight text-foreground">Color Schemes</h1>
          <p className="mt-2 text-muted-foreground">Three premium design directions for your social-commerce platform</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Implementation Instructions */}
        <div className="mb-16 p-8 bg-card border border-border rounded-2xl">
          <h2 className="text-2xl font-light mb-4 text-foreground">How to Use</h2>
          <div className="space-y-3 text-muted-foreground text-sm leading-relaxed">
            <p>
              <strong className="text-foreground">Currently viewing:</strong> {colorSchemes[0].name} (default)
            </p>
            <p>
              To switch between themes, update your <code className="bg-muted px-2 py-1 rounded text-foreground font-mono">app/layout.tsx</code>:
            </p>
            <pre className="bg-muted p-4 rounded text-foreground font-mono text-xs overflow-auto">
              {`// Change this import:
import './globals.css'  // Quiet Commerce
// import './globals-warm.css'  // Warm Editorial
// import './globals-trust.css'  // Trust & Utility`}
            </pre>
            <p>
              All three versions contain identical UI components and structure—only the color variables change. This allows seamless theme switching without touching any JSX or component logic.
            </p>
          </div>
        </div>

        {/* Color Schemes */}
        <div className="space-y-12">
          {colorSchemes.map((scheme, idx) => (
            <div key={idx} className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-light text-foreground">{scheme.name}</h3>
                  {scheme.recommended && (
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-accent text-accent-foreground">
                      RECOMMENDED
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm">{scheme.description}</p>
              </div>

              {/* Effects */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {scheme.effects.map((effect, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-card border border-border rounded-lg">
                    <span className="text-accent text-lg mt-0.5">→</span>
                    <span className="text-foreground text-sm">{effect}</span>
                  </div>
                ))}
              </div>

              {/* Colors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {scheme.colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => copyToClipboard(color.hex)}
                    className="group text-left p-4 bg-card border border-border rounded-xl hover:border-muted-foreground transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className="w-8 h-8 rounded border border-border"
                        style={{ backgroundColor: color.hex }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{color.role}</p>
                        <p className="text-sm text-foreground font-medium truncate">{color.name}</p>
                      </div>
                    </div>
                    <p className="text-xs font-mono text-muted-foreground group-hover:text-foreground">
                      {copiedColor === color.hex ? '✓ Copied!' : color.hex}
                    </p>
                  </button>
                ))}
              </div>

              {/* Divider */}
              {idx < colorSchemes.length - 1 && <div className="border-t border-border my-12" />}
            </div>
          ))}
        </div>

        {/* Best Use Cases */}
        <div className="mt-16 pt-16 border-t border-border">
          <h2 className="text-2xl font-light mb-8 text-foreground">Which Scheme for What?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 bg-card border border-border rounded-2xl">
              <h4 className="font-light text-lg text-foreground mb-3">Quiet Commerce</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Best for high-end, design-conscious brands. Premium feel. Highest conversion. Apple, Pinterest, Etsy style.
              </p>
            </div>
            <div className="p-6 bg-card border border-border rounded-2xl">
              <h4 className="font-light text-lg text-foreground mb-3">Warm Editorial</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Best for lifestyle, fashion, home decor brands. Emotional, magazine-like. Encourages browsing over buying.
              </p>
            </div>
            <div className="p-6 bg-card border border-border rounded-2xl">
              <h4 className="font-light text-lg text-foreground mb-3">Trust & Utility</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Best for electronics, tools, general goods. Professional, reliable. Amazon / Jumia style. Higher trust for practical items.
              </p>
            </div>
          </div>
        </div>

        {/* Color Theory */}
        <div className="mt-16 pt-16 border-t border-border">
          <h2 className="text-2xl font-light mb-8 text-foreground">Color Theory Notes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h4 className="font-medium text-foreground mb-3">Why These Palettes Work</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>All use soft backgrounds (no bright whites)</li>
                <li>All avoid neon or jarring accent colors</li>
                <li>All have consistent text contrast (WCAG AA+)</li>
                <li>All let product imagery be the hero</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-3">Colors to Avoid</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Bright red primary actions (signal panic)</li>
                <li>Neon colors (cheap marketplace signal)</li>
                <li>Multiple competing accent colors (cognitive overload)</li>
                <li>Dark mode for conversions (reduces intent)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
