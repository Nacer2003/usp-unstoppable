'use client'

import { Header } from '@/components/header'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

const mobileNavItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/players', label: 'Players', icon: '👥' },
  { href: '/matches', label: 'Matches', icon: '⚽' },
  { href: '/news', label: 'News', icon: '📰' },
  { href: '/gallery', label: 'Gallery', icon: '🖼️' },
]

export default function RecruitmentPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    videoUrl: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/recruitment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          position: '',
          experience: '',
          videoUrl: '',
        })
        setTimeout(() => setSubmitted(false), 5000)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">
        <section className="max-w-2xl mx-auto px-4 py-12 md:py-16">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Join USP</h1>
            <p className="text-lg text-muted-foreground">
              Apply to become part of the elite eFootball clan. Show us your skills and passion.
            </p>
          </div>

          {submitted && (
            <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 mb-6">
              <p className="text-green-400 font-medium">
                Application submitted successfully! We&apos;ll review it and get back to you soon.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-card border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-accent"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold mb-2">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-card border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-accent"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-card border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-accent"
              />
            </div>

            {/* Position */}
            <div>
              <label className="block text-sm font-semibold mb-2">Position *</label>
              <select
                name="position"
                value={formData.position}
                onChange={handleChange}
                required
                className="w-full bg-card border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-accent"
              >
                <option value="">Select a position</option>
                <option value="Goalkeeper">Goalkeeper</option>
                <option value="Defender">Defender</option>
                <option value="Midfielder">Midfielder</option>
                <option value="Forward">Forward</option>
                <option value="Coach">Coach</option>
              </select>
            </div>

            {/* Experience */}
            <div>
              <label className="block text-sm font-semibold mb-2">Experience & Skills</label>
              <textarea
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us about your experience, achievements, and why you want to join USP..."
                className="w-full bg-card border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-accent resize-none"
              />
            </div>

            {/* Video URL */}
            <div>
              <label className="block text-sm font-semibold mb-2">Highlight Video URL</label>
              <input
                type="url"
                name="videoUrl"
                value={formData.videoUrl}
                onChange={handleChange}
                placeholder="Link to your best plays/highlights"
                className="w-full bg-card border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-accent"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-accent hover:bg-accent/90 text-lg py-6"
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-6">
            * Required fields. Our recruitment team will review your application within 48 hours.
          </p>
        </section>
      </main>

      <MobileBottomNav items={mobileNavItems} />
    </>
  )
}
