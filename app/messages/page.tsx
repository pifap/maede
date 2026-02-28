'use client'

import { useState } from 'react'
import { Send, ChevronLeft, Phone, Info } from 'lucide-react'
import Link from 'next/link'

export default function MessagesScreen() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'seller', text: 'Hi! Thanks for your interest in this piece. Do you have any questions?', timestamp: '2:45 PM' },
    { id: 2, sender: 'buyer', text: 'Does this ship internationally?', timestamp: '2:47 PM' },
    { id: 3, sender: 'seller', text: 'Yes! We ship worldwide. Shipping would be around $35 to most countries.', timestamp: '2:50 PM' },
  ])

  const [inputValue, setInputValue] = useState('')

  const handleSend = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { id: messages.length + 1, sender: 'buyer', text: inputValue, timestamp: 'Now' }])
      setInputValue('')
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <Link href="/feed">
          <ChevronLeft className="w-6 h-6 text-foreground cursor-pointer" />
        </Link>
        <div className="flex-1 px-4">
          <h2 className="font-medium text-foreground">Artisan Studio</h2>
          <p className="text-xs text-muted-foreground">Active 5 minutes ago</p>
        </div>
        <Phone className="w-5 h-5 text-muted-foreground cursor-pointer" />
      </div>

      {/* Product Context Bar */}
      <div className="bg-muted px-4 py-3 flex gap-3 items-center border-b border-border">
        <img
          src="https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=60&h=60&q=80"
          alt="Product"
          className="w-14 h-14 rounded object-cover"
        />
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">About</p>
          <p className="text-sm font-medium text-foreground">Premium Ceramic Vessel</p>
          <p className="text-xs text-accent">$285</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'buyer' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-xs rounded-lg px-4 py-2.5 ${
                msg.sender === 'buyer'
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-muted text-foreground'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p className={`text-xs mt-1 ${msg.sender === 'buyer' ? 'text-accent-foreground/70' : 'text-muted-foreground'}`}>
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-card border-t border-border px-4 py-4 space-y-3">
        <div className="flex gap-2 items-center bg-muted rounded-lg px-3 py-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a question..."
            className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground text-sm"
          />
          <button
            onClick={handleSend}
            className="p-1.5 hover:bg-background rounded transition-colors"
          >
            <Send className="w-4 h-4 text-accent" />
          </button>
        </div>
        <p className="text-xs text-muted-foreground text-center">
          Responses usually within a few hours
        </p>
      </div>
    </main>
  )
}
