import { Header } from '@/components/header'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { CountdownTimer } from '@/components/countdown-timer'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const mobileNavItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/players', label: 'Players', icon: '👥' },
  { href: '/matches', label: 'Matches', icon: '⚽' },
  { href: '/news', label: 'News', icon: '📰' },
  { href: '/gallery', label: 'Gallery', icon: '🖼️' },
]

export const metadata = {
  title: 'USP Unstoppable | eFootball Elite',
  description:
    'Welcome to USP Unstoppable - The premier eFootball clan with elite players and legendary tournaments.',
}

export default function Home() {
  // Next major tournament date (example: 2 weeks from now)
  const nextTournamentDate = new Date()
  nextTournamentDate.setDate(nextTournamentDate.getDate() + 14)

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">
        {/* Hero Section */}
        <section className="relative min-h-screen bg-gradient-to-b from-secondary to-background flex items-center justify-center px-4">
          {/* Background Image Overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23d4af37\' fill-opacity=\'0.5\'%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'2\'/%3E%3C/g%3E%3C/svg%3E")',
            }}
          />

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            {/* Logo/Crown */}
            <div className="mb-8 flex justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-JRzyebxnO6Ib6rrlDq4mFSQsByBYNO.png"
                alt="USP Unstoppable Logo"
                className="w-32 h-32 md:w-40 md:h-40 object-contain drop-shadow-lg"
              />
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-accent mb-4 tracking-tight">
              USP Unstoppable
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-foreground mb-8 max-w-2xl mx-auto">
              The elite eFootball clan. Where legends are made and tournaments are won.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/recruitment">
                <Button className="w-full sm:w-auto bg-accent hover:bg-accent/90">
                  Join the Squad
                </Button>
              </Link>
              <Link href="/tournaments">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-accent text-accent hover:bg-accent/10"
                >
                  View Tournaments
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                { label: 'Elite Players', value: '50+' },
                { label: 'Tournaments Won', value: '15' },
                { label: 'Active Members', value: '200+' },
                { label: 'Founded', value: '2020' },
              ].map((stat) => (
                <div key={stat.label} className="bg-card/50 border border-border rounded-lg p-4">
                  <div className="text-2xl font-bold text-accent">{stat.value}</div>
                  <div className="text-xs text-muted-foreground uppercase mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Countdown Timer */}
            <div className="bg-card border border-border rounded-lg p-8 inline-block">
              <CountdownTimer targetDate={nextTournamentDate} label="Next Grand Tournament" />
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12">
            Featured
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Top Players',
                description: 'Meet the elite players of USP Unstoppable',
                icon: '⭐',
                href: '/players',
              },
              {
                title: 'Latest Matches',
                description: 'Check out recent match results and stats',
                icon: '⚽',
                href: '/matches',
              },
              {
                title: 'Tournaments',
                description: 'Browse our competitive tournament schedule',
                icon: '🏆',
                href: '/tournaments',
              },
            ].map((item) => (
              <Link key={item.href} href={item.href}>
                <div className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors cursor-pointer group h-full">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Join CTA Section */}
        <section className="bg-secondary py-16 md:py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Ready to Join the Unstoppable Elite?
            </h2>
            <p className="text-foreground mb-8 text-lg max-w-2xl mx-auto">
              Apply now to become part of the most competitive eFootball clan in the region.
            </p>
            <Link href="/recruitment">
              <Button className="bg-accent hover:bg-accent/90 text-lg px-8 py-6">
                Apply Now
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <MobileBottomNav items={mobileNavItems} />
    </>
  )
}
