'use client'

import { useState } from 'react'
import { Heart, MessageCircle, Share2, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import Link from 'next/link'

export default function ExpandedProductView() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const images = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80',
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-card border-b border-border px-4 py-3">
        <Link href="/feed">
          <ChevronLeft className="w-6 h-6 text-foreground cursor-pointer" />
        </Link>
        <h1 className="text-sm font-semibold text-foreground">Product Details</h1>
        <Share2 className="w-5 h-5 text-foreground cursor-pointer" />
      </div>

      {/* Media Carousel */}
      <div className="relative w-full bg-card aspect-square overflow-hidden">
        <img
          src={images[currentImageIndex]}
          alt="Product"
          className="w-full h-full object-cover"
        />

        {/* Carousel Controls */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 transition-all"
        >
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 transition-all"
        >
          <ChevronRight className="w-5 h-5 text-foreground" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImageIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentImageIndex
                  ? 'bg-foreground w-6'
                  : 'bg-foreground/30 w-2'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="px-4 py-8 space-y-6">
        {/* Title & Price */}
        <div>
          <h2 className="text-2xl font-light text-foreground mb-2">
            Premium Ceramic Vessel
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Handcrafted artisanal piece for refined spaces
          </p>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-light text-foreground">$285</span>
            <span className="text-sm text-muted-foreground line-through">$340</span>
          </div>
        </div>

        {/* Rating & Reviews */}
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-accent text-accent"
              />
            ))}
          </div>
          <span className="text-sm font-medium text-foreground">4.9</span>
          <span className="text-sm text-muted-foreground">(234 reviews)</span>
        </div>

        {/* Seller Card */}
        <div className="social-card p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=48&h=48&q=80"
                alt="Seller"
                className="w-12 h-12 rounded-full"
              />
              <div>
                <h3 className="font-medium text-foreground">Artisan Studio</h3>
                <p className="text-xs text-muted-foreground">Verified Seller</p>
              </div>
            </div>
            <button className="text-xs font-medium text-accent border border-border rounded-lg px-3 py-1.5 hover:bg-muted transition-colors">
              Follow
            </button>
          </div>
          <p className="text-sm text-muted-foreground">
            Independent ceramicist based in Portland, crafting each piece by hand
          </p>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <h3 className="font-medium text-foreground">About This Product</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This handcrafted ceramic vessel is made from ethically sourced clay and finished with a matte glaze. Perfect for dried flowers or as a sculptural accent. Each piece is unique.
          </p>
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Material</p>
            <p className="text-sm font-medium text-foreground">Ceramic</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Height</p>
            <p className="text-sm font-medium text-foreground">8 inches</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Shipping</p>
            <p className="text-sm font-medium text-foreground">2-5 days</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Returns</p>
            <p className="text-sm font-medium text-foreground">30 days</p>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="sticky bottom-0 bg-card border-t border-border px-4 py-4 space-y-3">
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-lg py-3 font-medium hover:opacity-90 transition-opacity"
        >
          <Heart
            className="w-5 h-5"
            fill={isWishlisted ? 'currentColor' : 'none'}
          />
          {isWishlisted ? 'Saved' : 'Save to Wishlist'}
        </button>
        <button className="w-full bg-accent text-accent-foreground rounded-lg py-3 font-medium hover:opacity-90 transition-opacity">
          Add to Cart
        </button>
        <Link href="/messages">
          <button className="w-full border border-border text-foreground rounded-lg py-3 font-medium hover:bg-muted transition-colors">
            Ask Seller
          </button>
        </Link>
      </div>
    </main>
  )
}
