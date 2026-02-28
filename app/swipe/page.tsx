'use client'

import { Heart, MessageCircle, Share2, ShoppingBag, ChevronUp, ChevronDown } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface SwipeProduct {
  id: string
  media: string
  isVideo: boolean
  storeName: string
  title: string
  price: number
  isWishlisted: boolean
}

const swipeProducts: SwipeProduct[] = [
  {
    id: '1',
    media: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=900&fit=crop',
    isVideo: false,
    storeName: 'Artisan & Co',
    title: 'Handcrafted Ceramic Vase',
    price: 240,
    isWishlisted: false,
  },
  {
    id: '2',
    media: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=900&fit=crop',
    isVideo: false,
    storeName: 'Luxe Jewelry',
    title: 'Gold Layered Pendant',
    price: 380,
    isWishlisted: false,
  },
  {
    id: '3',
    media: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=900&fit=crop',
    isVideo: false,
    storeName: 'Designer Frames',
    title: 'Vintage Sunglasses',
    price: 165,
    isWishlisted: false,
  },
  {
    id: '4',
    media: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=900&fit=crop',
    isVideo: false,
    storeName: 'Premium Watches',
    title: 'Classic Chronograph',
    price: 520,
    isWishlisted: false,
  },
]

export default function SwipeFeedPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [products, setProducts] = useState(swipeProducts)

  const current = products[currentIndex]

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length)
  }

  const toggleWishlist = () => {
    setProducts(products.map((p, i) =>
      i === currentIndex ? { ...p, isWishlisted: !p.isWishlisted } : p
    ))
  }

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      {/* Full Screen Swipe Container */}
      <div className="relative w-full h-screen">
        {/* Media */}
        <div className="relative w-full h-full">
          <Image
            src={current.media}
            alt={current.title}
            fill
            className="object-cover"
          />
          
          {/* Dark Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>

        {/* Navigation Arrows */}
        <div className="absolute left-1/2 -translate-x-1/2 top-4 z-20 flex flex-col items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur transition-all"
          >
            <ChevronUp size={24} className="text-white" />
          </button>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 bottom-32 z-20 flex flex-col items-center gap-2">
          <button
            onClick={handleNext}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur transition-all"
          >
            <ChevronDown size={24} className="text-white" />
          </button>
        </div>

        {/* Content Overlay - Bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4 z-10">
          {/* Product Info */}
          <div className="space-y-2">
            <p className="text-sm text-white/80 font-light">{current.storeName}</p>
            <h2 className="text-2xl text-white font-light text-pretty">{current.title}</h2>
            <p className="text-3xl text-white font-light">${current.price}</p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-2">
            <button className="w-full px-4 py-3 bg-white text-black font-medium rounded-lg transition-all hover:shadow-lg">
              <ShoppingBag className="w-5 h-5 inline mr-2" />
              Add to Cart
            </button>
            <button className="w-full px-4 py-3 bg-white/20 hover:bg-white/30 text-white font-medium rounded-lg backdrop-blur transition-all">
              Ask Seller
            </button>
          </div>

          {/* Social Actions */}
          <div className="flex items-center justify-between pt-3">
            <button
              onClick={toggleWishlist}
              className="flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-white/10 transition-colors"
            >
              <Heart
                size={20}
                className={current.isWishlisted ? 'fill-red-500 text-red-500' : 'text-white/70'}
              />
              <span className="text-sm text-white/70">{current.isWishlisted ? '1.2K' : 'Like'}</span>
            </button>
            <button className="flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-white/10 transition-colors">
              <MessageCircle size={20} className="text-white/70" />
              <span className="text-sm text-white/70">234</span>
            </button>
            <button className="flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-white/10 transition-colors">
              <Share2 size={20} className="text-white/70" />
              <span className="text-sm text-white/70">Share</span>
            </button>
          </div>
        </div>

        {/* Indicator Dots */}
        <div className="absolute top-8 right-6 z-20 flex flex-col gap-3">
          {products.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex ? 'bg-white h-6' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
