'use client'

import { useState } from 'react'
import { X, ChevronRight } from 'lucide-react'

interface ImportedPost {
  id: string
  image: string
  caption: string
  title?: string
  price?: string
  description?: string
  category?: string
  published?: boolean
}

const mockPosts: ImportedPost[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop',
    caption: 'New collection dropping 🔥',
    title: 'Premium Hoodie',
    price: '$89',
    category: 'Apparel',
    published: true,
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=500&fit=crop',
    caption: 'Limited edition leather bag',
    title: 'Leather Crossbody',
    price: '$129',
    category: 'Accessories',
    published: false,
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop',
    caption: 'Sunglasses season 🕶',
    title: 'Designer Sunglasses',
    price: '$159',
    category: 'Eyewear',
    published: true,
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=500&fit=crop',
    caption: 'Sneaker collab',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=500&fit=crop',
    caption: 'Watch your wrist',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop',
    caption: 'Spring collection preview',
  },
]

export default function SellerImport() {
  const [selectedPost, setSelectedPost] = useState<ImportedPost | null>(null)
  const [editedPost, setEditedPost] = useState<ImportedPost | null>(null)

  const handleEditPost = (post: ImportedPost) => {
    setSelectedPost(post)
    setEditedPost({ ...post })
  }

  const handleSavePost = () => {
    setSelectedPost(null)
    setEditedPost(null)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-background border-b border-border z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-light text-foreground">Your Instagram Posts</h1>
            <p className="text-sm text-muted-foreground mt-1">Select posts to turn into products</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">3 published • 3 pending</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Grid of imported posts */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {mockPosts.map((post) => (
            <button
              key={post.id}
              onClick={() => handleEditPost(post)}
              className="group relative rounded-xl overflow-hidden bg-card border border-border hover:border-foreground/30 transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-square bg-secondary overflow-hidden">
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Overlay info */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="w-full p-3">
                  {post.title ? (
                    <>
                      <p className="text-white font-medium text-sm">{post.title}</p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-white/80 text-xs">{post.price}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          post.published 
                            ? 'bg-green-500/20 text-green-600' 
                            : 'bg-yellow-500/20 text-yellow-600'
                        }`}>
                          {post.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                    </>
                  ) : (
                    <p className="text-white/80 text-xs">Add product details</p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Edit Panel Sidebar */}
      {selectedPost && editedPost && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-end">
          <div className="w-full sm:w-96 bg-background rounded-t-3xl border-t border-border p-6 space-y-6 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-light text-foreground">Edit Product</h2>
              <button
                onClick={() => {
                  setSelectedPost(null)
                  setEditedPost(null)
                }}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            {/* Preview image */}
            <div className="w-full aspect-square rounded-xl overflow-hidden bg-secondary">
              <img src={editedPost.image} alt="" className="w-full h-full object-cover" />
            </div>

            {/* Form fields */}
            <div className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase">
                  Product Title
                </label>
                <input
                  type="text"
                  value={editedPost.title || ''}
                  onChange={(e) => setEditedPost({ ...editedPost, title: e.target.value })}
                  placeholder="e.g., Premium Hoodie"
                  className="w-full px-3 py-2.5 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase">
                  Price
                </label>
                <input
                  type="text"
                  value={editedPost.price || ''}
                  onChange={(e) => setEditedPost({ ...editedPost, price: e.target.value })}
                  placeholder="e.g., $89"
                  className="w-full px-3 py-2.5 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase">
                  Description
                </label>
                <textarea
                  value={editedPost.description || ''}
                  onChange={(e) => setEditedPost({ ...editedPost, description: e.target.value })}
                  placeholder="Add product description..."
                  rows={3}
                  className="w-full px-3 py-2.5 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors resize-none"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase">
                  Category
                </label>
                <select
                  value={editedPost.category || ''}
                  onChange={(e) => setEditedPost({ ...editedPost, category: e.target.value })}
                  className="w-full px-3 py-2.5 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:border-foreground/30 transition-colors"
                >
                  <option value="">Select category</option>
                  <option value="Apparel">Apparel</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Eyewear">Eyewear</option>
                  <option value="Footwear">Footwear</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Publish toggle */}
              <div className="flex items-center justify-between pt-2">
                <label className="text-sm font-medium text-foreground">Publish to store</label>
                <button
                  onClick={() => setEditedPost({ ...editedPost, published: !editedPost.published })}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    editedPost.published ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-background transition-transform ${
                      editedPost.published ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => {
                  setSelectedPost(null)
                  setEditedPost(null)
                }}
                className="flex-1 px-4 py-2.5 border border-border rounded-lg font-medium text-foreground hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePost}
                className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Save Product
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
