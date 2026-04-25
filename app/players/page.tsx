import { Header } from '@/components/header'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { PlayerCard } from '@/components/player-card'
import { sql } from '@neondatabase/serverless'

const mobileNavItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/players', label: 'Players', icon: '👥' },
  { href: '/matches', label: 'Matches', icon: '⚽' },
  { href: '/news', label: 'News', icon: '📰' },
  { href: '/gallery', label: 'Gallery', icon: '🖼️' },
]

export const metadata = {
  title: 'Players | USP Unstoppable',
  description: 'Meet the elite players of USP Unstoppable eFootball clan.',
}

async function getPlayers() {
  try {
    const result = await sql`
      SELECT id, name, position, overall_rating, pace, shooting, passing, dribbling, defense, physical, image_url
      FROM players
      WHERE active = true
      ORDER BY overall_rating DESC
    `
    return result
  } catch (error) {
    console.error('Error fetching players:', error)
    return []
  }
}

export default async function PlayersPage() {
  const players = await getPlayers()

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">
        <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Elite Squad</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              The best players in the region. Each bringing their unique skills and competitive spirit.
            </p>
          </div>

          {players.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No players found. Check back soon!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {players.map((player: any) => (
                <PlayerCard
                  key={player.id}
                  id={player.id}
                  name={player.name}
                  position={player.position}
                  overallRating={player.overall_rating}
                  pace={player.pace}
                  shooting={player.shooting}
                  passing={player.passing}
                  dribbling={player.dribbling}
                  defense={player.defense}
                  physical={player.physical}
                  imageUrl={player.image_url}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <MobileBottomNav items={mobileNavItems} />
    </>
  )
}
