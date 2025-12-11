import { authMiddleware, optionalAuthMiddleware } from '../../middleware/express-auth'
import { Request, Response, NextFunction } from 'express'
import { verifyGuestToken } from '../../lib/guest-auth'
import { prisma } from '../../lib/prisma'

// Mock dependencies
jest.mock('../../lib/guest-auth')
jest.mock('../../lib/prisma', () => ({
  prisma: {
    session: {
      findUnique: jest.fn(),
    },
  },
}))

describe('Express Authentication Middleware', () => {
  let mockRequest: Partial<Request>
  let mockResponse: Partial<Response>
  let mockNext: NextFunction

  beforeEach(() => {
    mockRequest = {
      cookies: {},
      headers: {},
    }
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    }
    mockNext = jest.fn()
    jest.clearAllMocks()
  })

  describe('authMiddleware', () => {
    it('should allow authenticated NextAuth user', async () => {
      const mockSession = {
        user: {
          id: 'user123',
          name: 'Test User',
          email: 'test@example.com',
          auth_provider: 'google',
          preferences: {},
        },
      }

      ;(prisma.session.findUnique as jest.Mock).mockResolvedValue({
        sessionToken: 'valid-session-token',
        user: mockSession.user,
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // Future date
      })

      mockRequest.cookies = {
        'next-auth.session-token': 'valid-session-token',
      }

      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockNext).toHaveBeenCalled()
      expect((mockRequest as any).user).toEqual(mockSession.user)
      expect(mockResponse.status).not.toHaveBeenCalled()
    })

    it('should allow authenticated guest user', async () => {
      const mockGuestUser = {
        id: 'guest123',
        name: 'Guest User',
        auth_provider: 'guest',
        preferences: { theme: 'light' },
      }

      ;(verifyGuestToken as jest.Mock).mockReturnValue(mockGuestUser)

      mockRequest.cookies = {
        'guest-token': 'valid-guest-token',
      }

      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockNext).toHaveBeenCalled()
      expect((mockRequest as any).user).toEqual(mockGuestUser)
      expect(mockResponse.status).not.toHaveBeenCalled()
    })

    it('should reject unauthenticated requests', async () => {
      ;(prisma.session.findUnique as jest.Mock).mockResolvedValue(null)
      ;(verifyGuestToken as jest.Mock).mockReturnValue(null)

      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockResponse.status).toHaveBeenCalledWith(401)
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Authentication required' })
      expect(mockNext).not.toHaveBeenCalled()
    })

    it('should handle invalid NextAuth session', async () => {
      ;(prisma.session.findUnique as jest.Mock).mockResolvedValue(null)

      mockRequest.cookies = {
        'next-auth.session-token': 'invalid-session-token',
      }

      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockResponse.status).toHaveBeenCalledWith(401)
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Authentication required' })
      expect(mockNext).not.toHaveBeenCalled()
    })

    it('should handle expired sessions', async () => {
      ;(prisma.session.findUnique as jest.Mock).mockResolvedValue({
        sessionToken: 'expired-session-token',
        user: { id: 'user123' },
        expires: new Date(Date.now() - 24 * 60 * 60 * 1000), // Past date
      })

      mockRequest.cookies = {
        'next-auth.session-token': 'expired-session-token',
      }

      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockResponse.status).toHaveBeenCalledWith(401)
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Authentication required' })
      expect(mockNext).not.toHaveBeenCalled()
    })

    it('should handle invalid guest tokens', async () => {
      ;(verifyGuestToken as jest.Mock).mockReturnValue(null)

      mockRequest.cookies = {
        'guest-token': 'invalid-guest-token',
      }

      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockResponse.status).toHaveBeenCalledWith(401)
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Authentication required' })
      expect(mockNext).not.toHaveBeenCalled()
    })

    it('should handle authentication errors gracefully', async () => {
      ;(prisma.session.findUnique as jest.Mock).mockRejectedValue(new Error('Database error'))

      mockRequest.cookies = {
        'next-auth.session-token': 'valid-session-token',
      }

      await authMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockResponse.status).toHaveBeenCalledWith(401)
      expect(mockResponse.json).toHaveBeenCalledWith({ error: 'Authentication required' })
      expect(mockNext).not.toHaveBeenCalled()
    })
  })

  describe('optionalAuthMiddleware', () => {
    it('should allow authenticated user and attach user info', async () => {
      const mockUser = {
        id: 'user123',
        name: 'Test User',
        auth_provider: 'google',
        preferences: {},
      }

      ;(prisma.session.findUnique as jest.Mock).mockResolvedValue({
        sessionToken: 'valid-session-token',
        user: mockUser,
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
      })

      mockRequest.cookies = {
        'next-auth.session-token': 'valid-session-token',
      }

      await optionalAuthMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockNext).toHaveBeenCalled()
      expect((mockRequest as any).user).toEqual(mockUser)
      expect(mockResponse.status).not.toHaveBeenCalled()
    })

    it('should allow unauthenticated requests without user info', async () => {
      ;(prisma.session.findUnique as jest.Mock).mockResolvedValue(null)
      ;(verifyGuestToken as jest.Mock).mockReturnValue(null)

      await optionalAuthMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockNext).toHaveBeenCalled()
      expect((mockRequest as any).user).toBeUndefined()
      expect(mockResponse.status).not.toHaveBeenCalled()
    })

    it('should handle guest authentication in optional middleware', async () => {
      const mockGuestUser = {
        id: 'guest123',
        name: 'Guest User',
        auth_provider: 'guest',
        preferences: {},
      }

      ;(verifyGuestToken as jest.Mock).mockReturnValue(mockGuestUser)

      mockRequest.cookies = {
        'guest-token': 'valid-guest-token',
      }

      await optionalAuthMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockNext).toHaveBeenCalled()
      expect((mockRequest as any).user).toEqual(mockGuestUser)
      expect(mockResponse.status).not.toHaveBeenCalled()
    })

    it('should handle authentication errors gracefully and continue', async () => {
      ;(prisma.session.findUnique as jest.Mock).mockRejectedValue(new Error('Database error'))

      mockRequest.cookies = {
        'next-auth.session-token': 'valid-session-token',
      }

      await optionalAuthMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockNext).toHaveBeenCalled()
      expect((mockRequest as any).user).toBeUndefined()
      expect(mockResponse.status).not.toHaveBeenCalled()
    })

    it('should handle Authorization header for guest tokens', async () => {
      const mockGuestUser = {
        id: 'guest123',
        name: 'Guest User',
        auth_provider: 'guest',
        preferences: {},
      }

      ;(verifyGuestToken as jest.Mock).mockReturnValue(mockGuestUser)

      mockRequest.headers = {
        authorization: 'Bearer valid-guest-token',
      }

      await optionalAuthMiddleware(mockRequest as Request, mockResponse as Response, mockNext)

      expect(mockNext).toHaveBeenCalled()
      expect((mockRequest as any).user).toEqual(mockGuestUser)
      expect(verifyGuestToken).toHaveBeenCalledWith('valid-guest-token')
    })
  })
})