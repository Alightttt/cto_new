import jwt from 'jsonwebtoken'
import { prisma } from './prisma'

export interface GuestUser {
  id: string
  name: string
  email?: string
  auth_provider: 'guest'
  preferences: any
}

export async function createGuestUser(name: string): Promise<GuestUser> {
  const guestId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  
  const user = await prisma.user.create({
    data: {
      id: guestId,
      name,
      auth_provider: 'guest',
      preferences: {
        theme: 'light',
        language: 'en',
        notifications: true
      }
    }
  })

  const token = jwt.sign(
    { 
      sub: user.id, 
      type: 'guest',
      name: user.name 
    },
    process.env.NEXTAUTH_SECRET!,
    { expiresIn: '7d' }
  )

  return {
    id: user.id,
    name: user.name,
    auth_provider: 'guest',
    preferences: user.preferences as any
  }
}

export function verifyGuestToken(token: string): GuestUser | null {
  try {
    const decoded = jwt.verify(token, process.env.NEXTAUTH_SECRET!) as any
    
    if (decoded.type !== 'guest') {
      return null
    }

    return {
      id: decoded.sub,
      name: decoded.name,
      auth_provider: 'guest',
      preferences: {}
    }
  } catch (error) {
    return null
  }
}

export async function getGuestUser(userId: string): Promise<GuestUser | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId }
  })

  if (!user || user.auth_provider !== 'guest') {
    return null
  }

  return {
    id: user.id,
    name: user.name,
    auth_provider: 'guest',
    preferences: user.preferences as any
  }
}
