'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

interface NewsArticle {
  id: number
  title: string
  slug: string
  published: boolean
  published_at?: string
}

export default function AdminNewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
  })

  useEffect(() => {
    fetch('/api/admin/news')
      .then((res) => res.json())
      .then((data) => {
        setArticles(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Error fetching articles:', err)
        setLoading(false)
      })
  }, [])

  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const slug = formData.title.toLowerCase().replace(/\s+/g, '-')
      const response = await fetch('/api/admin/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          slug,
        }),
      })

      if (response.ok) {
        const newArticle = await response.json()
        setArticles([...articles, newArticle])
        setFormData({ title: '', content: '', category: '' })
        setShowForm(false)
      }
    } catch (error) {
      console.error('Error adding article:', error)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/admin" className="text-2xl font-serif font-bold text-accent">
            USP Admin
          </Link>
          <span className="text-sm text-muted-foreground">News Management</span>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold">News Articles</h1>
            <p className="text-muted-foreground mt-1">
              Create and manage news articles
            </p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-accent hover:bg-accent/90"
          >
            {showForm ? 'Cancel' : '+ New Article'}
          </Button>
        </div>

        {/* Add Article Form */}
        {showForm && (
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Create New Article</h2>
            <form onSubmit={handleAddArticle} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                  className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  placeholder="e.g., Tournament, Match Report, Team News"
                  className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Content *
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  required
                  rows={6}
                  className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-accent resize-none"
                />
              </div>

              <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                Create Article
              </Button>
            </form>
          </div>
        )}

        {/* Articles List */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-muted-foreground">
              Loading articles...
            </div>
          ) : articles.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              No articles yet. Create your first article!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Slug
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Published
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {articles.map((article) => (
                    <tr
                      key={article.id}
                      className="border-b border-border hover:bg-muted transition-colors"
                    >
                      <td className="px-6 py-4 font-medium max-w-xs truncate">
                        {article.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {article.slug}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            article.published
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-gray-500/20 text-gray-400'
                          }`}
                        >
                          {article.published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-muted-foreground">
                        {article.published_at
                          ? new Date(article.published_at).toLocaleDateString()
                          : '—'}
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-accent hover:text-accent/80 text-sm font-medium">
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
