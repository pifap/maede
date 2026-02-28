'use client'

import { Heart, MessageCircle, Share2 } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface ProductCardProps {
  product: {
    id: number
    title: string
    creator: string
    price: string
    image: string
    liked: boolean
    likes: number
    comments: number
  }
  onLike: () => void
}

export default function ProductCard({ product, onLike }: ProductCardProps) {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <div className="social-card group">
      {/* Image Container */}
      <div
        className="relative w-full aspect-square overflow-hidden bg-secondary"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Overlay on Hover */}
        {isHovering && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition-all duration-300">
            <button className="px-6 py-2 bg-foreground text-background rounded-lg font-medium hover:bg-primary transition-colors">
              View Details
            </button>
          </div>
        )}

        {/* Quick Actions - Top Right */}
        <button
          onClick={onLike}
          className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              product.liked ? 'fill-accent text-accent' : 'text-foreground'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Title and Price */}
        <div>
          <h3 className="text-sm font-medium text-foreground line-clamp-2">
            {product.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            by {product.creator}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between">
          <p className="text-lg font-light text-foreground">
            {product.price}
          </p>
          <button className="px-3 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-medium hover:bg-primary/90 transition-colors">
            Add to Bag
          </button>
        </div>

        {/* Engagement Stats */}
        <div className="border-t border-border pt-3 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 hover:text-foreground transition-colors">
              <Heart className="w-4 h-4" />
              {product.likes}
            </button>
            <button className="flex items-center gap-1 hover:text-foreground transition-colors">
              <MessageCircle className="w-4 h-4" />
              {product.comments}
            </button>
          </div>
          <button className="hover:text-foreground transition-colors p-1 hover:bg-secondary rounded">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
