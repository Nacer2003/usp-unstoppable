import { Header } from '@/components/header'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { sql } from '@neondatabase/serverless'

const mobileNavItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/players', label: 'Players', icon: '👥' },
  { href: '/matches', label: 'Matches', icon: '⚽' },
  { href: '/news', label: 'News', icon: '📰' },
  { href: '/gallery', label: 'Gallery', icon: '🖼️' },
]

export const metadata = {
  title: 'Gallery | USP Unstoppable',
  description: 'Photos and highlights from USP Unstoppable events and tournaments.',
}

async function getGallery() {
  try {
    const result = await sql`
      SELECT id, title, image_url, category, event_date
      FROM gallery
      ORDER BY event_date DESC
      LIMIT 30
    `
    return result
  } catch (error) {
    console.error('Error fetching gallery:', error)
    return []
  }
}

export default async function GalleryPage() {
  const images = await getGallery()

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">
        <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Gallery</h1>
            <p className="text-lg text-muted-foreground">
              Moments from our tournaments, matches, and events.
            </p>
          </div>

          {images.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Gallery coming soon. Check back for photos!
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((image: any) => (
                <div
                  key={image.id}
                  className="group relative overflow-hidden rounded-lg bg-muted aspect-square cursor-pointer"
                >
                  <img
                    src={image.image_url}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-end p-4">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="font-semibold text-white text-sm">{image.title}</p>
                      {image.category && (
                        <p className="text-xs text-gray-300">{image.category}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <MobileBottomNav items={mobileNavItems} />
    </>
  )
}
