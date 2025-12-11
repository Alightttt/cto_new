import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { authMiddleware, optionalAuthMiddleware } from '../middleware/express-auth'
import userRoutes from './routes/users'

const app = express()
const port = process.env.PORT || 3001

// Middleware
app.use(cors({
  origin: process.env.NEXTAUTH_URL || 'http://localhost:3000',
  credentials: true,
}))
app.use(express.json())
app.use(cookieParser())

// Routes
app.use('/api/users', authMiddleware, userRoutes)
app.use('/api/public', optionalAuthMiddleware, (req, res) => {
  res.json({ message: 'Public endpoint accessible by all' })
})

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

app.listen(port, () => {
  console.log(`API server running on port ${port}`)
})

export default app
