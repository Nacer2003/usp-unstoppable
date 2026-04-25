import { Header } from '@/components/header'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { sql } from '@neondatabase/serverless'
import Link from 'next/link'

const mobileNavItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/players', label: 'Players', icon: '👥' },
  { href: '/matches', label: 'Matches', icon: '⚽' },
  { href: '/news', label: 'News', icon: '📰' },
  { href: '/gallery', label: 'Gallery', icon: '🖼️' },
]

export const metadata = {
  title: 'Tournaments | USP Unstoppable',
  description: 'Browse our competitive tournament schedule and results.',
}

async function getTournaments() {
  try {
    const result = await sql`
      SELECT id, name, description, start_date, end_date, format, image_url, status
      FROM tournaments
      ORDER BY start_date DESC
      LIMIT 12
    `
    return result
  } catch (error) {
    console.error('Error fetching tournaments:', error)
    return []
  }
}

export default async function TournamentsPage() {
  const tournaments = await getTournaments()

  const upcomingTournaments = tournaments.filter(
    (t: any) => new Date(t.start_date) > new Date()
  )
  const activeTournaments = tournaments.filter(
    (t: any) => t.status === 'live'
  )
  const completedTournaments = tournaments.filter(
    (t: any) => t.status === 'completed'
  )

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">
        <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Tournaments</h1>
            <p className="text-lg text-muted-foreground">
              Compete in our prestigious tournaments and prove your skills.
            </p>
          </div>

          {/* Active Tournaments */}
          {activeTournaments.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-6 text-accent">🔴 Live Now</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeTournaments.map((tournament: any) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Tournaments */}
          {upcomingTournaments.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-6">Upcoming</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingTournaments.map((tournament: any) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            </div>
          )}

          {/* Completed Tournaments */}
          {completedTournaments.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-muted-foreground">
                Past Tournaments
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedTournaments.map((tournament: any) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            </div>
          )}

          {tournaments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No tournaments scheduled. Check back soon!
              </p>
            </div>
          )}
        </section>
      </main>

      <MobileBottomNav items={mobileNavItems} />
    </>
  )
}

function TournamentCard({ tournament }: { tournament: any }) {
  const statusBadge = {
    upcoming: '📅',
    live: '🔴',
    completed: '✅',
  }

  const formatBadge = {
    league: 'League',
    knockout: 'Knockout',
    group: 'Group Stage',
  }

  return (
    <Link href={`/tournaments/${tournament.id}`}>
      <div className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition-colors group cursor-pointer">
        {tournament.image_url && (
          <div className="w-full h-32 bg-muted overflow-hidden">
            <img
              src={tournament.image_url}
              alt={tournament.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          </div>
        )}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <span className="text-xl">
              {statusBadge[tournament.status as keyof typeof statusBadge] || '📋'}
            </span>
            {tournament.format && (
              <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded uppercase font-semibold">
                {formatBadge[tournament.format as keyof typeof formatBadge]}
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors truncate">
            {tournament.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {tournament.description}
          </p>
          <time className="text-xs text-muted-foreground">
            {new Date(tournament.start_date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </time>
        </div>
      </div>
    </Link>
  )
}
