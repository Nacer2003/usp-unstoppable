import { Header } from '@/components/header'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'

const mobileNavItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/players', label: 'Players', icon: '👥' },
  { href: '/matches', label: 'Matches', icon: '⚽' },
  { href: '/news', label: 'News', icon: '📰' },
  { href: '/gallery', label: 'Gallery', icon: '🖼️' },
]

export const metadata = {
  title: 'Standings | USP Unstoppable',
  description: 'Tournament standings and league tables.',
}

export default async function StandingsPage() {
  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">
        <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Standings</h1>
            <p className="text-lg text-muted-foreground">
              Tournament standings and league tables.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <p className="text-muted-foreground mb-4">
              No active tournaments at the moment.
            </p>
            <p className="text-sm text-muted-foreground">
              Check back soon for standings from upcoming tournaments.
            </p>
          </div>
        </section>
      </main>

      <MobileBottomNav items={mobileNavItems} />
    </>
  )
}
