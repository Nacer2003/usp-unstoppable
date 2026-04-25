'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/players', label: 'Players' },
  { href: '/matches', label: 'Matches' },
  { href: '/tournaments', label: 'Tournaments' },
  { href: '/news', label: 'News' },
  { href: '/standings', label: 'Standings' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/recruitment', label: 'Recruitment' },
]

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const isAdminRoute = pathname.startsWith('/admin')

  if (isAdminRoute) {
    return null
  }

  return (
    <header className="sticky top-0 bg-card border-b border-border z-40">
      <div className="max-w-7xl mx-auto px-4">
        {/* Desktop Header */}
        <div className="hidden md:flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="text-3xl font-serif font-bold text-accent">USP</div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">
              Unstoppable
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors py-2 border-b-2 ${
                    isActive
                      ? 'border-accent text-accent'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Admin Link */}
          <Link
            href="/admin/login"
            className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
          >
            Admin
          </Link>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between h-14 pb-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-serif font-bold text-accent">USP</div>
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-xl text-accent"
          >
            ☰
          </button>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="absolute top-14 left-0 right-0 bg-card border-b border-border">
              <nav className="flex flex-col">
                {navItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`px-4 py-3 text-sm font-medium border-l-2 ${
                        isActive
                          ? 'border-accent text-accent'
                          : 'border-transparent text-foreground'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                })}
                <Link
                  href="/admin/login"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium border-l-2 border-transparent text-muted-foreground"
                >
                  Admin
                </Link>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
