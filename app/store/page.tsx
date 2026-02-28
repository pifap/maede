'use client'

import { Heart, Share2, MapPin, Users } from 'lucide-react'
import Link from 'next/link'

interface Product {
  id: string
  image: string
  title: string
  price: string
  category: string
}

const storeProducts: Product[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop',
    title: 'Premium Hoodie',
    price: '$89',
    category: 'Apparel',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=500&fit=crop',
    title: 'Leather Crossbody',
    price: '$129',
    category: 'Accessories',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop',
    title: 'Designer Sunglasses',
    price: '$159',
    category: 'Eyewear',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=500&fit=crop',
    title: 'Sneaker Collaboration',
    price: '$145',
    category: 'Footwear',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=500&fit=crop',
    title: 'Chronograph Watch',
    price: '$249',
    category: 'Accessories',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop',
    title: 'Spring Essentials',
    price: '$79',
    category: 'Apparel',
  },
]

export default function StorePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link href="/home" className="text-xs text-muted-foreground hover:text-foreground transition-colors mb-4 inline-block">
            ← Back
          </Link>
        </div>
      </div>

      {/* Store Header */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-8 mb-16">
          {/* Store info */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 rounded-2xl bg-secondary ring-1 ring-border overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
                alt="Store avatar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex-1">
            <h1 className="text-4xl font-light text-foreground mb-2">Studio Collections</h1>
            <p className="text-base text-muted-foreground mb-6 leading-relaxed max-w-lg">
              Independent designer creating limited-edition pieces. Handcrafted with intention, designed for those who appreciate quality over quantity.
            </p>

            {/* Store stats */}
            <div className="flex flex-wrap gap-6 mb-6">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground">
                  <span className="font-medium">2,847</span> followers
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground">Based in Brooklyn</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Follow Store
              </button>
              <button className="px-6 py-2.5 border border-border text-foreground rounded-lg font-medium hover:bg-secondary transition-colors">
                <Share2 className="w-4 h-4 inline mr-2" />
                Share
              </button>
            </div>
          </div>
        </div>

        {/* Featured section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-light text-foreground">Featured</h2>
            <Link href="#" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {storeProducts.slice(0, 3).map((product) => (
              <Link
                key={product.id}
                href={`/product?id=${product.id}`}
                className="group"
              >
                <div className="rounded-2xl bg-card border border-border overflow-hidden hover:border-foreground/30 transition-all duration-300">
                  {/* Image */}
                  <div className="aspect-square bg-secondary overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Heart className="w-5 h-5 text-foreground" />
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">{product.category}</p>
                    <h3 className="text-base font-medium text-foreground mb-3">{product.title}</h3>
                    <p className="text-lg font-light text-primary">{product.price}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* All products */}
        <div>
          <h2 className="text-2xl font-light text-foreground mb-8">All products</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {storeProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product?id=${product.id}`}
                className="group"
              >
                <div className="rounded-2xl bg-card border border-border overflow-hidden hover:border-foreground/30 transition-all duration-300">
                  {/* Image */}
                  <div className="aspect-square bg-secondary overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Heart className="w-5 h-5 text-foreground" />
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">{product.category}</p>
                    <h3 className="text-base font-medium text-foreground mb-3 group-hover:text-primary transition-colors">{product.title}</h3>
                    <p className="text-lg font-light text-primary">{product.price}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
