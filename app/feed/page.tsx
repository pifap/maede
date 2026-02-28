'use client'

import { Heart, MessageCircle, Share2, Star, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface FeedProduct {
  id: string
  image: string
  storeName: string
  storeAvatar: string
  title: string
  price: number
  rating: number
  reviews: number
  isWishlisted: boolean
}

const feedProducts: FeedProduct[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=600&fit=crop',
    storeName: 'Artisan & Co',
    storeAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop',
    title: 'Handcrafted Ceramic Vase',
    price: 240,
    rating: 4.8,
    reviews: 342,
    isWishlisted: false,
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=600&fit=crop',
    storeName: 'Luxe Jewelry',
    storeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop',
    title: 'Gold Layered Pendant',
    price: 380,
    rating: 4.9,
    reviews: 528,
    isWishlisted: false,
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=600&fit=crop',
    storeName: 'Designer Frames',
    storeAvatar: 'https://images.unsplash.com/photo-1507794778202-b1949a3a46d7?w=40&h=40&fit=crop',
    title: 'Vintage Sunglasses',
    price: 165,
    rating: 4.7,
    reviews: 289,
    isWishlisted: false,
  },
]

export default function FeedPage() {
  const [products, setProducts] = useState(feedProducts)

  const toggleWishlist = (id: string) => {
    setProducts(products.map(p => 
      p.id === id ? { ...p, isWishlisted: !p.isWishlisted } : p
    ))
  }

  return (
    <main className="min-h-screen bg-background pt-16">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="sticky top-16 bg-background/95 backdrop-blur-sm z-10 border-b border-border py-4 px-4">
          <h1 className="text-2xl font-light text-foreground">Discover</h1>
        </div>

        {/* Feed Cards */}
        <div className="space-y-8 pb-12 px-4">
          {products.map(product => (
            <div key={product.id} className="social-card">
              {/* Store Header */}
              <div className="flex items-center gap-3 p-4 border-b border-border">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={product.storeAvatar}
                    alt={product.storeName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{product.storeName}</p>
                  <p className="text-xs text-muted-foreground">Independent Creator</p>
                </div>
              </div>

              {/* Product Image */}
              <div className="relative w-full bg-muted overflow-hidden" style={{ aspectRatio: '3/4' }}>
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Product Info & Actions */}
              <div className="p-6 space-y-4">
                <div>
                  <h2 className="text-lg font-light text-foreground mb-2">{product.title}</h2>
                  <p className="text-2xl font-light text-foreground mb-3">${product.price}</p>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(product.rating) ? 'fill-foreground text-foreground' : 'text-border'}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-3">
                  <button className="px-4 py-3 bg-foreground text-background font-medium rounded-lg transition-all hover:shadow-md">
                    <ShoppingBag className="w-4 h-4 inline mr-2" />
                    Add to Cart
                  </button>
                  <button className="px-4 py-3 bg-muted text-foreground font-medium rounded-lg transition-all hover:bg-border">
                    Ask Seller
                  </button>
                </div>

                {/* Secondary Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="flex items-center gap-2 py-2 px-3 hover:bg-muted rounded-lg transition-colors"
                  >
                    <Heart
                      size={18}
                      className={product.isWishlisted ? 'fill-destructive text-destructive' : 'text-muted-foreground'}
                    />
                    <span className="text-sm text-foreground">Wishlist</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                      <MessageCircle size={18} className="text-muted-foreground" />
                    </button>
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                      <Share2 size={18} className="text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
