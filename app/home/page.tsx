import { Heart, Search, User, ShoppingBag, MessageCircle, Share2, Play } from 'lucide-react'
import Header from '@/components/header'
import HeroSection from '@/components/hero-section'
import FeaturedProducts from '@/components/featured-products'
import SocialFeed from '@/components/social-feed'
import Footer from '@/components/footer'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturedProducts />
      <SocialFeed />
      <Footer />
    </main>
  )
}
