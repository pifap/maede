'use client'

import { useState } from 'react'
import { Trash2, ChevronLeft, Plus, Minus } from 'lucide-react'
import Link from 'next/link'

export default function CartScreen() {
  const [items, setItems] = useState([
    { id: 1, name: 'Premium Ceramic Vessel', price: 285, quantity: 1, image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=200&q=80' },
    { id: 2, name: 'Linen Throw Pillow', price: 95, quantity: 2, image: 'https://images.unsplash.com/photo-1584622614875-2953ed47db1c?w=200&q=80' },
  ])

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(id)
    } else {
      setItems(items.map(item => item.id === id ? { ...item, quantity: newQuantity } : item))
    }
  }

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id))
  }

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 0 ? 12 : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-card border-b border-border px-4 py-4">
        <Link href="/feed">
          <ChevronLeft className="w-6 h-6 text-foreground cursor-pointer" />
        </Link>
        <h1 className="text-lg font-semibold text-foreground">Your Cart</h1>
        <div className="w-6" />
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <p className="text-muted-foreground text-center">Your cart is empty</p>
            <Link href="/feed">
              <button className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity">
                Continue Shopping
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3 px-4 py-6">
            {items.map((item) => (
              <div key={item.id} className="social-card p-4 flex gap-4">
                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />

                {/* Product Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{item.name}</h3>
                    <p className="text-accent font-medium text-sm mt-1">${item.price}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-muted rounded transition-colors"
                    >
                      <Minus className="w-4 h-4 text-foreground" />
                    </button>
                    <span className="text-sm font-medium text-foreground w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-muted rounded transition-colors"
                    >
                      <Plus className="w-4 h-4 text-foreground" />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-auto p-1 hover:bg-destructive/10 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {items.length > 0 && (
        <div className="bg-card border-t border-border px-4 py-6 space-y-4">
          {/* Summary Lines */}
          <div className="space-y-3 pb-4 border-b border-border">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="text-foreground">${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span className="text-foreground">${tax.toFixed(2)}</span>
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between items-baseline">
            <span className="text-muted-foreground">Total</span>
            <span className="text-3xl font-light text-foreground">${total.toFixed(2)}</span>
          </div>

          {/* Checkout Button */}
          <button className="w-full bg-accent text-accent-foreground rounded-lg py-3 font-medium hover:opacity-90 transition-opacity mt-4">
            Proceed to Checkout
          </button>
          <Link href="/feed">
            <button className="w-full border border-border text-foreground rounded-lg py-3 font-medium hover:bg-muted transition-colors">
              Continue Shopping
            </button>
          </Link>
        </div>
      )}
    </main>
  )
}
