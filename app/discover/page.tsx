'use client'

import { Heart } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface DiscoverProduct {
  id: string
  image: string
  title: string
  price: number
  storeName: string
  isWishlisted: boolean
}

const discoverProducts: DiscoverProduct[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=350&fit=crop',
    title: 'Ceramic Vase',
    price: 240,
    storeName: 'Artisan & Co',
    isWishlisted: false,
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=280&h=420&fit=crop',
    title: 'Gold Pendant',
    price: 380,
    storeName: 'Luxe Jewelry',
    isWishlisted: false,
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=320&fit=crop',
    title: 'Sunglasses',
    price: 165,
    storeName: 'Designer Frames',
    isWishlisted: false,
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=270&h=380&fit=crop',
    title: 'Chronograph Watch',
    price: 520,
    storeName: 'Premium Watches',
    isWishlisted: false,
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1544923408-75c9f4d4c8e8?w=300&h=360&fit=crop',
    title: 'Leather Bag',
    price: 450,
    storeName: 'Leather Co',
    isWishlisted: false,
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=290&h=400&fit=crop',
    title: 'Designer Scarf',
    price: 195,
    storeName: 'Textile Artisans',
    isWishlisted: false,
  },
  {
    id: '7',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=310&h=330&fit=crop',
    title: 'Minimalist Ring',
    price: 280,
    storeName: 'Luxe Jewelry',
    isWishlisted: false,
  },
  {
    id: '8',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=280&h=370&fit=crop',
    title: 'Porcelain Bowl',
    price: 160,
    storeName: 'Artisan & Co',
    isWishlisted: false,
  },
]

export default function DiscoverPage() {
  const [products, setProducts] = useState(discoverProducts)

  const toggleWishlist = (id: string) => {
    setProducts(products.map(p =>
      p.id === id ? { ...p, isWishlisted: !p.isWishlisted } : p
    ))
  }

  return (
    <main className="min-h-screen bg-background pt-16">
      {/* Header */}
      <div className="sticky top-16 bg-background/95 backdrop-blur-sm z-10 border-b border-border py-4 px-4">
        <h1 className="text-2xl font-light text-foreground">Explore</h1>
        <p className="text-sm text-muted-foreground mt-1">Curated collections from independent makers</p>
      </div>

      {/* Masonry Grid */}
      <div className="px-4 py-8 pb-12">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="break-inside-avoid group relative bg-card rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden bg-muted rounded-xl">
                <div style={{ aspectRatio: Math.random() > 0.5 ? '3/4' : '4/5' }}>
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Wishlist Button Overlay */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full transition-all opacity-0 group-hover:opacity-100"
                >
                  <Heart
                    size={18}
                    className={product.isWishlisted ? 'fill-destructive text-destructive' : 'text-foreground'}
                  />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4 space-y-2">
                <h3 className="text-sm font-medium text-foreground line-clamp-2">{product.title}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-lg font-light text-foreground">${product.price}</p>
                  <p className="text-xs text-muted-foreground">{product.storeName}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
