import { createGuestUser, verifyGuestToken, getGuestUser } from '../../lib/guest-auth'
import { prisma } from '../../lib/prisma'

// Mock Prisma
jest.mock('../../lib/prisma', () => ({
  prisma: {
    user: {
      create: jest.fn(),
      findUnique: jest.fn(),
    },
  },
}))

// Mock JWT
jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
  verify: jest.fn(),
}))

describe('Guest Authentication', () => {
  const mockJwtSign = jest.mocked(require('jsonwebtoken').sign)
  const mockPrisma = jest.mocked(prisma)

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('createGuestUser', () => {
    it('should create a guest user successfully', async () => {
      const name = 'Test Guest'
      const mockUser = {
        id: 'guest_1234567890_abc123def',
        name: 'Test Guest',
        auth_provider: 'guest',
        preferences: {
          theme: 'light',
          language: 'en',
          notifications: true,
        },
      }

      mockPrisma.user.create.mockResolvedValue(mockUser)
      mockJwtSign.mockReturnValue('mock-jwt-token')

      const result = await createGuestUser(name)

      expect(result).toEqual({
        id: mockUser.id,
        name: mockUser.name,
        auth_provider: 'guest',
        preferences: mockUser.preferences,
      })

      expect(mockPrisma.user.create).toHaveBeenCalledWith({
        data: {
          id: expect.stringMatching(/^guest_\d+_[a-z0-9]+$/),
          name: 'Test Guest',
          auth_provider: 'guest',
          preferences: {
            theme: 'light',
            language: 'en',
            notifications: true,
          },
        },
      })

      expect(mockJwtSign).toHaveBeenCalledWith(
        {
          sub: mockUser.id,
          type: 'guest',
          name: mockUser.name,
        },
        process.env.NEXTAUTH_SECRET,
        { expiresIn: '7d' }
      )
    })

    it('should handle errors during guest user creation', async () => {
      const name = 'Test Guest'
      mockPrisma.user.create.mockRejectedValue(new Error('Database error'))

      await expect(createGuestUser(name)).rejects.toThrow('Database error')
    })
  })

  describe('verifyGuestToken', () => {
    it('should verify a valid guest token', () => {
      const { verify } = require('jsonwebtoken')
      const mockVerify = jest.mocked(verify)
      
      const mockDecoded = {
        sub: 'guest_123',
        type: 'guest',
        name: 'Test Guest',
      }

      mockVerify.mockReturnValue(mockDecoded as any)

      const result = verifyGuestToken('valid-jwt-token')

      expect(result).toEqual({
        id: 'guest_123',
        name: 'Test Guest',
        auth_provider: 'guest',
        preferences: {},
      })

      expect(mockVerify).toHaveBeenCalledWith(
        'valid-jwt-token',
        process.env.NEXTAUTH_SECRET
      )
    })

    it('should return null for invalid token', () => {
      const { verify } = require('jsonwebtoken')
      const mockVerify = jest.mocked(verify)
      
      mockVerify.mockImplementation(() => {
        throw new Error('Invalid token')
      })

      const result = verifyGuestToken('invalid-jwt-token')

      expect(result).toBeNull()
    })

    it('should return null for non-guest token', () => {
      const { verify } = require('jsonwebtoken')
      const mockVerify = jest.mocked(verify)
      
      const mockDecoded = {
        sub: 'user_123',
        type: 'nextauth',
        name: 'Test User',
      }

      mockVerify.mockReturnValue(mockDecoded as any)

      const result = verifyGuestToken('nextauth-jwt-token')

      expect(result).toBeNull()
    })
  })

  describe('getGuestUser', () => {
    it('should return guest user data', async () => {
      const mockUser = {
        id: 'guest_123',
        name: 'Test Guest',
        auth_provider: 'guest',
        preferences: {
          theme: 'dark',
          language: 'en',
        },
      }

      mockPrisma.user.findUnique.mockResolvedValue(mockUser)

      const result = await getGuestUser('guest_123')

      expect(result).toEqual({
        id: 'guest_123',
        name: 'Test Guest',
        auth_provider: 'guest',
        preferences: {
          theme: 'dark',
          language: 'en',
        },
      })

      expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: 'guest_123' },
      })
    })

    it('should return null for non-existent user', async () => {
      mockPrisma.user.findUnique.mockResolvedValue(null)

      const result = await getGuestUser('nonexistent')

      expect(result).toBeNull()
    })

    it('should return null for non-guest user', async () => {
      const mockUser = {
        id: 'user_123',
        name: 'Test User',
        auth_provider: 'google',
        preferences: {},
      }

      mockPrisma.user.findUnique.mockResolvedValue(mockUser)

      const result = await getGuestUser('user_123')

      expect(result).toBeNull()
    })
  })
})