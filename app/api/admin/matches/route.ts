import { auth } from '@/auth'
import { sql } from '@neondatabase/serverless'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const result = await sql`
      SELECT id, home_team, away_team, home_score, away_score, match_date, competition, status
      FROM matches
      ORDER BY match_date DESC
      LIMIT 50
    `

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error fetching matches:', error)
    return NextResponse.json(
      { error: 'Failed to fetch matches' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const data = await request.json()
    const {
      home_team,
      away_team,
      match_date,
      competition,
      status,
      home_score,
      away_score,
    } = data

    if (!home_team || !away_team || !match_date || !competition) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const result = await sql`
      INSERT INTO matches (home_team, away_team, match_date, competition, status, home_score, away_score)
      VALUES (${home_team}, ${away_team}, ${match_date}, ${competition}, ${status || 'scheduled'}, ${home_score || null}, ${away_score || null})
      RETURNING id, home_team, away_team, home_score, away_score, match_date, competition, status
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error('Error creating match:', error)
    return NextResponse.json(
      { error: 'Failed to create match' },
      { status: 500 }
    )
  }
}
