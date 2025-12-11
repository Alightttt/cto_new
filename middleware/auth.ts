import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { verifyGuestToken } from '../lib/guest-auth'
import { getToken } from 'next-auth/jwt'

export interface AuthenticatedUser {
  id: string
  name?: string
  email?: string
  auth_provider: string
  preferences?: any
}

// Middleware that requires authentication (any type)
export async function authMiddleware(req: NextRequest) {
  try {
    const user = await authenticateUser(req)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' }, 
        { status: 401 }
      )
    }

    // Add user info to request for use in route handlers
    const requestHeaders = new Headers(req.headers)
    requestHeaders.set('x-user-id', user.id)
    requestHeaders.set('x-user-auth-provider', user.auth_provider)
    
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  } catch (error) {
    console.error('Auth middleware error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' }, 
      { status: 401 }
    )
  }
}

// Middleware that makes authentication optional
export async function optionalAuthMiddleware(req: NextRequest) {
  try {
    const user = await authenticateUser(req)
    
    // Add user info to request if authenticated
    if (user) {
      const requestHeaders = new Headers(req.headers)
      requestHeaders.set('x-user-id', user.id)
      requestHeaders.set('x-user-auth-provider', user.auth_provider)
      
      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      })
    }
    
    // Continue without authentication
    return NextResponse.next()
  } catch (error) {
    console.error('Optional auth middleware error:', error)
    // Continue without authentication on error
    return NextResponse.next()
  }
}

async function authenticateUser(req: NextRequest): Promise<AuthenticatedUser | null> {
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

async function authenticateWithNextAuth(req: NextRequest): Promise<AuthenticatedUser | null> {
  try {
    const token = await getToken({ 
      req, 
      secret: process.env.NEXTAUTH_SECRET 
    })

    if (!token || !token.sub) {
      return null
    }

    return {
      id: token.sub,
      name: token.name,
      email: token.email,
      auth_provider: (token as any).auth_provider || 'nextauth',
      preferences: (token as any).preferences,
    }
  } catch (error) {
    return null
  }
}

async function authenticateWithGuest(req: NextRequest): Promise<AuthenticatedUser | null> {
  try {
    // Check for guest token in cookies or Authorization header
    let guestToken = req.cookies.get('guest-token')?.value
    
    if (!guestToken) {
      const authHeader = req.headers.get('authorization')
      if (authHeader?.startsWith('Bearer ')) {
        guestToken = authHeader.substring(7)
      }
    }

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

// TypeScript types for Express middleware
export interface AuthenticatedRequest extends Request {
  user?: AuthenticatedUser
}

// For Express.js middleware
export function createExpressAuthMiddleware() {
  return async (req: any, res: any, next: any) => {
    try {
      // Try NextAuth session first
      const nextAuthUser = await authenticateExpressNextAuth(req)
      if (nextAuthUser) {
        req.user = nextAuthUser
        return next()
      }

      // Try guest authentication
      const guestUser = await authenticateExpressGuest(req)
      if (guestUser) {
        req.user = guestUser
        return next()
      }

      // No authentication found
      return res.status(401).json({ error: 'Authentication required' })
    } catch (error) {
      console.error('Express auth middleware error:', error)
      return res.status(401).json({ error: 'Authentication failed' })
    }
  }
}

async function authenticateExpressNextAuth(req: any): Promise<AuthenticatedUser | null> {
  try {
    // Check for NextAuth session token in cookies
    const sessionToken = req.cookies['next-auth.session-token'] || 
                        req.cookies['__Secure-next-auth.session-token']
    
    if (!sessionToken) {
      return null
    }

    // Verify the session token with NextAuth
    const { prisma } = await import('../lib/prisma')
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

async function authenticateExpressGuest(req: any): Promise<AuthenticatedUser | null> {
  try {
    const guestToken = req.cookies['guest-token'] || 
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
