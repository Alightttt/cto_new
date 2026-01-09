import { Router } from 'express'
import { prisma } from '../../lib/prisma'

const router = Router()

// Get current user profile
router.get('/profile', async (req, res) => {
  try {
    const userId = (req as any).user?.id
    
    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' })
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        auth_provider: true,
        preferences: true,
        createdAt: true,
        updatedAt: true,
      }
    })

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json(user)
  } catch (error) {
    console.error('Error fetching user profile:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Update user preferences
router.put('/preferences', async (req, res) => {
  try {
    const userId = (req as any).user?.id
    const { preferences } = req.body

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' })
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { preferences },
      select: {
        id: true,
        name: true,
        email: true,
        auth_provider: true,
        preferences: true,
      }
    })

    res.json(updatedUser)
  } catch (error) {
    console.error('Error updating preferences:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get user sessions (for NextAuth users only)
router.get('/sessions', async (req, res) => {
  try {
    const userId = (req as any).user?.id

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' })
    }

    const sessions = await prisma.session.findMany({
      where: { userId },
      select: {
        id: true,
        sessionToken: true,
        expires: true,
      }
    })

    res.json(sessions)
  } catch (error) {
    console.error('Error fetching sessions:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Logout (revoke session for NextAuth users, mark as invalid for guests)
router.post('/logout', async (req, res) => {
  try {
    const userId = (req as any).user?.id
    const authProvider = (req as any).user?.auth_provider

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' })
    }

    if (authProvider === 'guest') {
      // For guests, we could implement a cleanup process
      res.json({ message: 'Guest session ended' })
    } else {
      // For NextAuth users, revoke the current session
      const sessionToken = req.cookies['next-auth.session-token'] || 
                          req.cookies['__Secure-next-auth.session-token']
      
      if (sessionToken) {
        await prisma.session.delete({
          where: { sessionToken }
        })
      }
      
      res.json({ message: 'Logged out successfully' })
    }
  } catch (error) {
    console.error('Error during logout:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router
