import { NextRequest, NextResponse } from 'next/server'
import { createGuestUser } from '../../../lib/guest-auth'

export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json()

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { error: 'Name is required' },
        { status: 400 }
      )
    }

    const guestUser = await createGuestUser(name.trim())

    // Set guest token cookie
    const response = NextResponse.json({ success: true, user: guestUser })
    
    // In a real implementation, you would generate and set a JWT token here
    // For now, we'll just return success and let the client handle the session
    
    return response
  } catch (error) {
    console.error('Error creating guest user:', error)
    return NextResponse.json(
      { error: 'Failed to create guest user' },
      { status: 500 }
    )
  }
}