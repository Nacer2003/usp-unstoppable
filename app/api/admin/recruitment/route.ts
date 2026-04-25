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
      SELECT id, name, email, phone, position, status, applied_at
      FROM recruitment
      ORDER BY applied_at DESC
      LIMIT 100
    `

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error fetching recruitment:', error)
    return NextResponse.json(
      { error: 'Failed to fetch applications' },
      { status: 500 }
    )
  }
}
