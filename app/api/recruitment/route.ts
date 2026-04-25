import { sql } from '@neondatabase/serverless'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const { name, email, phone, position, experience, videoUrl } = data

    // Validate required fields
    if (!name || !email || !position) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Insert into database
    await sql`
      INSERT INTO recruitment (name, email, phone, position, experience, video_url, status)
      VALUES (${name}, ${email}, ${phone || null}, ${position}, ${experience || null}, ${videoUrl || null}, 'pending')
    `

    return NextResponse.json(
      { message: 'Application submitted successfully' },
      { status: 201 }
    )
  } catch (error) {
    console.error('Recruitment API error:', error)
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    )
  }
}
