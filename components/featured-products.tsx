'use client'

import { Heart, MessageCircle, Share2 } from 'lucide-react'
import { useState } from 'react'
import ProductCard from './product-card'

const FEATURED_PRODUCTS = [
  {
    id: 1,
    title: 'Artisan Leather Tote',
    creator: 'Studio Moderne',
    price: '$285',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop',
    liked: false,
    likes: 1240,
    comments: 48,
  },
  {
    id: 2,
    title: 'Minimalist Chair',
    creator: 'Nordic Design Co',
    price: '$1,840',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&h=500&fit=crop',
    liked: false,
    likes: 2156,
    comments: 87,
  },
  {
    id: 3,
    title: 'Silk Scarf Collection',
    creator: 'Atelier Silk',
    price: '$125',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop',
    liked: false,
    likes: 892,
    comments: 34,
  },
  {
    id: 4,
    title: 'Artisan Ceramics',
    creator: 'Clay Studio',
    price: '$95',
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=500&fit=crop',
    liked: false,
    likes: 756,
    comments: 29,
  },
  {
    id: 5,
    title: 'Premium Candles',
    creator: 'Luminescence',
    price: '$68',
    image: 'https://images.unsplash.com/photo-1615634260851-0e82a3d3d96b?w=500&h=500&fit=crop',
    liked: false,
    likes: 1134,
    comments: 56,
  },
  {
    id: 6,
    title: 'Luxury Watch',
    creator: 'Horological Arts',
    price: '$1,200',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&h=500&fit=crop',
    liked: false,
    likes: 3421,
    comments: 142,
  },
]

export default function FeaturedProducts() {
  const [products, setProducts] = useState(FEATURED_PRODUCTS)

  const toggleLike = (id: number) => {
    setProducts(products.map(p =>
      p.id === id
        ? {
          ...p,
          liked: !p.liked,
          likes: p.liked ? p.likes - 1 : p.likes + 1,
        }
        : p
    ))
  }

  return (
    <section className="bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-foreground mb-4">
            Featured Collections
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Handpicked pieces from creators we love. Each item curated for quality, design, and story.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onLike={() => toggleLike(product.id)}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-16">
          <button className="px-8 py-3 border border-border rounded-lg font-medium text-foreground hover:bg-secondary transition-colors">
            View All Products
          </button>
        </div>
      </div>
    </section>
  )
}
