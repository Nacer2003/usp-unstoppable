import { Header } from '@/components/header'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { MatchCard } from '@/components/match-card'
import { sql } from '@neondatabase/serverless'

const mobileNavItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/players', label: 'Players', icon: '👥' },
  { href: '/matches', label: 'Matches', icon: '⚽' },
  { href: '/news', label: 'News', icon: '📰' },
  { href: '/gallery', label: 'Gallery', icon: '🖼️' },
]

export const metadata = {
  title: 'Matches | USP Unstoppable',
  description: 'Latest matches and results from USP Unstoppable.',
}

async function getMatches() {
  try {
    const result = await sql`
      SELECT id, home_team, away_team, home_score, away_score, match_date, competition, status, image_url
      FROM matches
      ORDER BY match_date DESC
      LIMIT 20
    `
    return result
  } catch (error) {
    console.error('Error fetching matches:', error)
    return []
  }
}

export default async function MatchesPage() {
  const matches = await getMatches()

  const upcomingMatches = matches.filter(
    (m: any) => new Date(m.match_date) > new Date()
  )
  const pastMatches = matches.filter((m: any) => new Date(m.match_date) <= new Date())

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">
        <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Matches</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Stay updated with all our competitive matches and tournament results.
            </p>
          </div>

          {/* Upcoming Matches */}
          {upcomingMatches.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-6">Upcoming Matches</h2>
              <div className="grid gap-4">
                {upcomingMatches.map((match: any) => (
                  <MatchCard
                    key={match.id}
                    homeTeam={match.home_team}
                    awayTeam={match.away_team}
                    homeScore={match.home_score}
                    awayScore={match.away_score}
                    matchDate={new Date(match.match_date)}
                    competition={match.competition}
                    status={match.status}
                    imageUrl={match.image_url}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Past Matches */}
          {pastMatches.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Past Matches</h2>
              <div className="grid gap-4">
                {pastMatches.map((match: any) => (
                  <MatchCard
                    key={match.id}
                    homeTeam={match.home_team}
                    awayTeam={match.away_team}
                    homeScore={match.home_score}
                    awayScore={match.away_score}
                    matchDate={new Date(match.match_date)}
                    competition={match.competition}
                    status={match.status}
                    imageUrl={match.image_url}
                  />
                ))}
              </div>
            </div>
          )}

          {matches.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No matches found. Check back soon!</p>
            </div>
          )}
        </section>
      </main>

      <MobileBottomNav items={mobileNavItems} />
    </>
  )
}
