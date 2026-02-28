'use client'

import { Heart, MessageCircle, Share2, Play } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

const FEED_ITEMS = [
  {
    id: 1,
    creator: 'Sarah Chen',
    handle: '@sarahchen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1503217191512-c9a91ff00b6d?w=600&h=600&fit=crop',
    caption: 'New collection drops tomorrow. Handcrafted with love in our Tokyo studio.',
    likes: 5234,
    comments: 189,
    products: ['Silk Scarf Collection', 'Minimalist Chair'],
  },
  {
    id: 2,
    creator: 'Design Studio',
    handle: '@designstudio',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1549887534-f81065250cda?w=600&h=600&fit=crop',
    caption: 'Behind the scenes of our latest photoshoot. This collection celebrates sustainability and style.',
    likes: 3421,
    comments: 143,
    isVideo: true,
    products: ['Artisan Leather Tote'],
  },
  {
    id: 3,
    creator: 'Luxury Goods',
    handle: '@luxurygoods',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1495705794272-b5f2ee5f3e65?w=600&h=600&fit=crop',
    caption: 'Timeless elegance. Every detail matters.',
    likes: 8765,
    comments: 412,
    products: ['Luxury Watch'],
  },
]

export default function SocialFeed() {
  const [likedItems, setLikedItems] = useState<number[]>([])

  const toggleLike = (id: number) => {
    setLikedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  return (
    <section className="bg-secondary py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-foreground mb-4">
            From Our Community
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how creators and collectors are styling their pieces
          </p>
        </div>

        {/* Feed */}
        <div className="space-y-6">
          {FEED_ITEMS.map((item) => (
            <div key={item.id} className="social-card overflow-hidden">
              {/* Header */}
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Image
                    src={item.avatar}
                    alt={item.creator}
                    width={44}
                    height={44}
                    className="w-11 h-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      {item.creator}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.handle}
                    </p>
                  </div>
                </div>
                <button className="text-muted-foreground hover:text-foreground">
                  •••
                </button>
              </div>

              {/* Image/Video */}
              <div className="relative w-full aspect-square bg-muted overflow-hidden group">
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
                {item.isVideo && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                    <div className="bg-white/90 p-3 rounded-full hover:bg-white transition-colors">
                      <Play className="w-6 h-6 text-foreground fill-foreground" />
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="p-4 flex items-center gap-6 border-b border-border">
                <button
                  onClick={() => toggleLike(item.id)}
                  className="flex items-center gap-2 hover:opacity-60 transition-opacity"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      likedItems.includes(item.id)
                        ? 'fill-accent text-accent'
                        : 'text-foreground'
                    }`}
                  />
                  <span className="text-sm text-muted-foreground">
                    {likedItems.includes(item.id)
                      ? item.likes + 1
                      : item.likes}
                  </span>
                </button>
                <button className="flex items-center gap-2 hover:opacity-60 transition-opacity">
                  <MessageCircle className="w-5 h-5 text-foreground" />
                  <span className="text-sm text-muted-foreground">
                    {item.comments}
                  </span>
                </button>
                <button className="flex items-center gap-2 hover:opacity-60 transition-opacity ml-auto">
                  <Share2 className="w-5 h-5 text-foreground" />
                </button>
              </div>

              {/* Caption */}
              <div className="p-4 space-y-3">
                <p className="text-sm text-foreground leading-relaxed">
                  {item.caption}
                </p>

                {/* Tagged Products */}
                {item.products.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.products.map((product, idx) => (
                      <span
                        key={idx}
                        className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full hover:bg-primary/20 transition-colors cursor-pointer"
                      >
                        {product}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-12">
          <button className="px-8 py-3 border border-border rounded-lg font-medium text-foreground hover:bg-card transition-colors">
            Load More Stories
          </button>
        </div>
      </div>
    </section>
  )
}
