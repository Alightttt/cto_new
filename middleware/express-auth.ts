import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { verifyGuestToken } from '../lib/guest-auth'
import { prisma } from '../lib/prisma'

export interface AuthenticatedUser {
  id: string
  name?: string
  email?: string
  auth_provider: string
  preferences?: any
}

// Middleware that requires authentication
export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await authenticateUser(req)
    
    if (!user) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    // Add user info to request
    (req as any).user = user
    next()
  } catch (error) {
    console.error('Auth middleware error:', error)
    return res.status(401).json({ error: 'Authentication failed' })
  }
}

// Middleware that makes authentication optional
export async function optionalAuthMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await authenticateUser(req)
    
    // Add user info to request if authenticated
    if (user) {
      (req as any).user = user
    }
    
    next()
  } catch (error) {
    console.error('Optional auth middleware error:', error)
    // Continue without authentication on error
    next()
  }
}

async function authenticateUser(req: Request): Promise<AuthenticatedUser | null> {
  // First, try to authenticate with NextAuth
  const nextAuthUser = await authenticateWithNextAuth(req)
  if (nextAuthUser) {
    return nextAuthUser
  }

  // If NextAuth fails, try guest authentication
  const guestUser = await authenticateWithGuest(req)
  if (guestUser) {
    return guestUser
  }

  return null
}

async function authenticateWithNextAuth(req: Request): Promise<AuthenticatedUser | null> {
  try {
    // Check for NextAuth session token in cookies
    const sessionToken = (req as any).cookies?.['next-auth.session-token'] || 
                        (req as any).cookies?.['__Secure-next-auth.session-token']
    
    if (!sessionToken) {
      return null
    }

    // Verify the session token with NextAuth
    const session = await prisma.session.findUnique({
      where: { sessionToken },
      include: { user: true }
    })

    if (!session || session.expires < new Date()) {
      return null
    }

    return {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      auth_provider: session.user.auth_provider,
      preferences: session.user.preferences as any,
    }
  } catch (error) {
    return null
  }
}

async function authenticateWithGuest(req: Request): Promise<AuthenticatedUser | null> {
  try {
    const guestToken = (req as any).cookies?.['guest-token'] || 
                      req.headers.authorization?.replace('Bearer ', '')

    if (!guestToken) {
      return null
    }

    const guestUser = verifyGuestToken(guestToken)
    
    if (!guestUser) {
      return null
    }

    return {
      id: guestUser.id,
      name: guestUser.name,
      email: guestUser.email,
      auth_provider: 'guest',
      preferences: guestUser.preferences,
    }
  } catch (error) {
    return null
  }
}
