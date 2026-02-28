'use client'

import { useState } from 'react'
import { ChevronRight, Heart, ShoppingBag, Bookmark, Settings, LogOut } from 'lucide-react'
import Link from 'next/link'

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'sellers' | 'settings'>('orders')

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card border-b border-border px-4 py-4">
        <h1 className="text-lg font-semibold text-foreground">Account</h1>
      </div>

      {/* Profile Section */}
      <div className="bg-card px-4 py-6 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&q=80"
            alt="Profile"
            className="w-16 h-16 rounded-full"
          />
          <div>
            <h2 className="font-medium text-foreground">Sarah Anderson</h2>
            <p className="text-sm text-muted-foreground">Member since 2022</p>
          </div>
        </div>
        <Link href="/settings">
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </Link>
      </div>

      {/* Tabs */}
      <div className="sticky top-16 z-30 bg-card border-b border-border flex gap-8 px-4 overflow-x-auto">
        {[
          { id: 'orders', label: 'Orders', icon: ShoppingBag },
          { id: 'wishlist', label: 'Wishlist', icon: Heart },
          { id: 'sellers', label: 'Sellers', icon: Bookmark },
          { id: 'settings', label: 'Settings', icon: Settings },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-4 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-foreground text-foreground'
                : 'border-transparent text-muted-foreground'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="px-4 py-6">
        {activeTab === 'orders' && (
          <div className="space-y-3">
            {[
              { id: 1, name: 'Premium Ceramic Vessel', date: 'Jan 15, 2025', status: 'Delivered', price: '$285' },
              { id: 2, name: 'Linen Throw Pillow', date: 'Jan 8, 2025', status: 'In Transit', price: '$95' },
            ].map((order) => (
              <div key={order.id} className="social-card p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-foreground text-sm">{order.name}</h3>
                  <span className="text-accent text-sm font-medium">{order.price}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-muted-foreground">{order.date}</p>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div className="space-y-3">
            {[
              { id: 1, name: 'Artisan Wooden Bowl', price: '$145', saved: '2 weeks ago' },
              { id: 2, name: 'Minimalist Wall Shelf', price: '$89', saved: '1 month ago' },
              { id: 3, name: 'Handmade Candle Set', price: '$65', saved: '2 months ago' },
            ].map((item) => (
              <div key={item.id} className="social-card p-4">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-medium text-foreground text-sm">{item.name}</h3>
                  <span className="text-accent font-medium text-sm">{item.price}</span>
                </div>
                <p className="text-xs text-muted-foreground">Saved {item.saved}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'sellers' && (
          <div className="space-y-3">
            {[
              { id: 1, name: 'Artisan Studio', followers: '2,450', status: 'Following' },
              { id: 2, name: 'Minimal Co.', followers: '5,120', status: 'Following' },
            ].map((seller) => (
              <div key={seller.id} className="social-card p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&q=80"
                    alt={seller.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{seller.name}</h3>
                    <p className="text-xs text-muted-foreground">{seller.followers} followers</p>
                  </div>
                </div>
                <button className="text-xs font-medium border border-border rounded-lg px-3 py-1.5 hover:bg-muted transition-colors">
                  {seller.status}
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-3">
            {[
              { label: 'Email Address', value: 'sarah@example.com' },
              { label: 'Phone Number', value: '+1 (555) 123-4567' },
              { label: 'Shipping Address', value: '123 Main St, Portland, OR' },
              { label: 'Payment Method', value: '•••• 4242' },
            ].map((setting, idx) => (
              <div key={idx} className="social-card p-4">
                <p className="text-xs text-muted-foreground mb-1">{setting.label}</p>
                <p className="text-sm font-medium text-foreground">{setting.value}</p>
              </div>
            ))}

            {/* Logout */}
            <button className="w-full mt-6 flex items-center justify-center gap-2 border border-destructive text-destructive rounded-lg py-3 font-medium hover:bg-destructive/5 transition-colors">
              <LogOut className="w-4 h-4" />
              Log Out
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
