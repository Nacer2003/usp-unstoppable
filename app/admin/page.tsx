import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { signOut } from '@/auth'

export const metadata = {
  title: 'Admin Dashboard | USP Unstoppable',
  description: 'Manage USP Unstoppable content and data.',
}

export default async function AdminDashboard() {
  const session = await auth()

  if (!session) {
    redirect('/admin/login')
  }

  const menuItems = [
    {
      icon: '👥',
      title: 'Players',
      description: 'Manage player profiles and stats',
      href: '/admin/players',
    },
    {
      icon: '⚽',
      title: 'Matches',
      description: 'Create and update match records',
      href: '/admin/matches',
    },
    {
      icon: '🏆',
      title: 'Tournaments',
      description: 'Manage tournaments and brackets',
      href: '/admin/tournaments',
    },
    {
      icon: '📰',
      title: 'News',
      description: 'Create and publish news articles',
      href: '/admin/news',
    },
    {
      icon: '🖼️',
      title: 'Gallery',
      description: 'Upload and manage images',
      href: '/admin/gallery',
    },
    {
      icon: '📝',
      title: 'Recruitment',
      description: 'Review player applications',
      href: '/admin/recruitment',
    },
    {
      icon: '🔄',
      title: 'Transfers',
      description: 'Track player transfers',
      href: '/admin/transfers',
    },
    {
      icon: '🥇',
      title: 'Trophies',
      description: 'Add and manage trophies',
      href: '/admin/trophies',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="bg-card border-b border-border sticky top-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-serif font-bold text-accent">USP Admin</h1>
          </div>

          <form
            action={async () => {
              'use server'
              await signOut({ redirectTo: '/admin/login' })
            }}
          >
            <button
              type="submit"
              className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
            >
              Logout
            </button>
          </form>
        </div>
      </header>

      {/* Admin Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h2 className="text-3xl font-serif font-bold mb-2">Dashboard</h2>
          <p className="text-muted-foreground">
            Welcome back! Manage your USP Unstoppable content from here.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors cursor-pointer h-full group">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-semibold mb-1 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-16">
          <h3 className="text-2xl font-serif font-bold mb-6">Overview</h3>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: 'Active Players', value: '—' },
              { label: 'Upcoming Matches', value: '—' },
              { label: 'Applications', value: '—' },
              { label: 'Published News', value: '—' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-card border border-border rounded-lg p-4"
              >
                <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-accent">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
