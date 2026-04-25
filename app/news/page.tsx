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
  title: 'News | USP Unstoppable',
  description: 'Latest news and updates from USP Unstoppable.',
}

async function getNews() {
  try {
    const result = await sql`
      SELECT id, title, slug, content, image_url, category, published_at
      FROM news
      WHERE published = true
      ORDER BY published_at DESC
      LIMIT 12
    `
    return result
  } catch (error) {
    console.error('Error fetching news:', error)
    return []
  }
}

export default async function NewsPage() {
  const news = await getNews()

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">
        <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">News & Updates</h1>
            <p className="text-lg text-muted-foreground">
              Stay tuned for the latest news, announcements, and updates from USP Unstoppable.
            </p>
          </div>

          {news.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                No news articles yet. Check back soon for updates!
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {news.map((article: any) => (
                <Link key={article.slug} href={`/news/${article.slug}`}>
                  <article className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition-colors group cursor-pointer h-full">
                    {article.image_url && (
                      <div className="w-full h-48 bg-muted overflow-hidden">
                        <img
                          src={article.image_url}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      {article.category && (
                        <span className="inline-block bg-accent/20 text-accent text-xs font-semibold px-2 py-1 rounded mb-3 uppercase">
                          {article.category}
                        </span>
                      )}
                      <h2 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                        {article.content.substring(0, 150)}...
                      </p>
                      <time className="text-xs text-muted-foreground">
                        {new Date(article.published_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>

      <MobileBottomNav items={mobileNavItems} />
    </>
  )
}
