'use client'

import Link from 'next/link'

export default function AdminTournamentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/admin" className="text-2xl font-serif font-bold text-accent">
            USP Admin
          </Link>
          <span className="text-sm text-muted-foreground">
            Tournaments Management
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-serif font-bold mb-2">Tournaments</h1>
        <p className="text-muted-foreground mb-8">
          Manage tournaments and brackets
        </p>

        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <p className="text-muted-foreground">
            Tournament management coming soon
          </p>
        </div>
      </main>
    </div>
  )
}
