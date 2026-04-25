'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

interface Application {
  id: number
  name: string
  email: string
  position: string
  status: string
  applied_at: string
}

export default function AdminRecruitmentPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/recruitment')
      .then((res) => res.json())
      .then((data) => {
        setApplications(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Error fetching applications:', err)
        setLoading(false)
      })
  }, [])

  const updateStatus = async (id: number, newStatus: string) => {
    try {
      await fetch(`/api/admin/recruitment/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      setApplications(
        applications.map((app) =>
          app.id === id ? { ...app, status: newStatus } : app
        )
      )
    } catch (error) {
      console.error('Error updating status:', error)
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
          <span className="text-sm text-muted-foreground">
            Recruitment Management
          </span>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold">Applications</h1>
          <p className="text-muted-foreground mt-1">Review player applications</p>
        </div>

        {/* Applications List */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-muted-foreground">
              Loading applications...
            </div>
          ) : applications.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              No applications yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Position
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Applied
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
                  {applications.map((app) => (
                    <tr
                      key={app.id}
                      className="border-b border-border hover:bg-muted transition-colors"
                    >
                      <td className="px-6 py-4 font-medium">{app.name}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {app.email}
                      </td>
                      <td className="px-6 py-4 text-sm">{app.position}</td>
                      <td className="px-6 py-4 text-xs text-muted-foreground">
                        {new Date(app.applied_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={app.status}
                          onChange={(e) =>
                            updateStatus(app.id, e.target.value)
                          }
                          className={`px-2 py-1 rounded text-xs font-semibold border-0 cursor-pointer ${
                            app.status === 'approved'
                              ? 'bg-green-500/20 text-green-400'
                              : app.status === 'rejected'
                              ? 'bg-red-500/20 text-red-400'
                              : app.status === 'reviewing'
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-blue-500/20 text-blue-400'
                          }`}
                        >
                          <option value="pending">Pending</option>
                          <option value="reviewing">Reviewing</option>
                          <option value="approved">Approved</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-accent hover:text-accent/80 text-sm font-medium">
                          View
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
