'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

interface Match {
  id: number
  home_team: string
  away_team: string
  home_score?: number
  away_score?: number
  match_date: string
  competition: string
  status: string
}

export default function AdminMatchesPage() {
  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    homeTeam: '',
    awayTeam: '',
    matchDate: '',
    competition: '',
    status: 'scheduled',
  })

  useEffect(() => {
    fetch('/api/admin/matches')
      .then((res) => res.json())
      .then((data) => {
        setMatches(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Error fetching matches:', err)
        setLoading(false)
      })
  }, [])

  const handleAddMatch = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/admin/matches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          home_team: formData.homeTeam,
          away_team: formData.awayTeam,
          match_date: new Date(formData.matchDate).toISOString(),
          competition: formData.competition,
          status: formData.status,
        }),
      })

      if (response.ok) {
        const newMatch = await response.json()
        setMatches([...matches, newMatch])
        setFormData({
          homeTeam: '',
          awayTeam: '',
          matchDate: '',
          competition: '',
          status: 'scheduled',
        })
        setShowForm(false)
      }
    } catch (error) {
      console.error('Error adding match:', error)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/admin" className="text-2xl font-serif font-bold text-accent">
            USP Admin
          </Link>
          <span className="text-sm text-muted-foreground">Matches Management</span>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold">Matches</h1>
            <p className="text-muted-foreground mt-1">Manage your matches and results</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-accent hover:bg-accent/90"
          >
            {showForm ? 'Cancel' : '+ Add Match'}
          </Button>
        </div>

        {/* Add Match Form */}
        {showForm && (
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Add New Match</h2>
            <form onSubmit={handleAddMatch} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Home Team *</label>
                  <input
                    type="text"
                    value={formData.homeTeam}
                    onChange={(e) =>
                      setFormData({ ...formData, homeTeam: e.target.value })
                    }
                    required
                    className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Away Team *</label>
                  <input
                    type="text"
                    value={formData.awayTeam}
                    onChange={(e) =>
                      setFormData({ ...formData, awayTeam: e.target.value })
                    }
                    required
                    className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Match Date *</label>
                  <input
                    type="datetime-local"
                    value={formData.matchDate}
                    onChange={(e) =>
                      setFormData({ ...formData, matchDate: e.target.value })
                    }
                    required
                    className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Competition *
                  </label>
                  <input
                    type="text"
                    value={formData.competition}
                    onChange={(e) =>
                      setFormData({ ...formData, competition: e.target.value })
                    }
                    required
                    placeholder="e.g., League, Cup, Friendly"
                    className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-accent"
                >
                  <option value="scheduled">Scheduled</option>
                  <option value="live">Live</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                Add Match
              </Button>
            </form>
          </div>
        )}

        {/* Matches List */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-muted-foreground">
              Loading matches...
            </div>
          ) : matches.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              No matches yet. Add your first match to get started.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Home Team
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Away Team
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Competition
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {matches.map((match) => (
                    <tr
                      key={match.id}
                      className="border-b border-border hover:bg-muted transition-colors"
                    >
                      <td className="px-6 py-4 font-medium">{match.home_team}</td>
                      <td className="px-6 py-4 font-medium">{match.away_team}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {new Date(match.match_date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm">{match.competition}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            match.status === 'completed'
                              ? 'bg-green-500/20 text-green-400'
                              : match.status === 'live'
                              ? 'bg-red-500/20 text-red-400'
                              : 'bg-blue-500/20 text-blue-400'
                          }`}
                        >
                          {match.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-accent hover:text-accent/80 text-sm font-medium">
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
