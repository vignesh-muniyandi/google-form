import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import internRoutes from './routes/internRoutes.js'
import authRoutes from './routes/authRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const startServer = async () => {
  try {
    await connectDB()

    // Middleware
    app.use(cors())
    app.use(express.json())
    app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

    // API routes
    app.use('/api/interns', internRoutes)
    app.use('/api/auth', authRoutes)

    // Health check
    app.get('/', (req, res) => {
      res.json({ success: true, message: 'Intern Details API is running' })
    })

    // Global error handler for multer and other unhandled errors
    app.use((err, req, res, next) => {
      if (err) {
        console.error('Unhandled error:', err)
        return res.status(400).json({
          success: false,
          message: err.message || 'An unexpected error occurred',
        })
      }
      next()
    })

    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })

    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use.`)
        process.exit(1)
      }
      console.error('Server error:', error)
      process.exit(1)
    })

    process.on('SIGINT', () => {
      console.log('Gracefully shutting down')
      server.close(() => process.exit(0))
    })
  } catch (error) {
    console.error('Startup error:', error)
    process.exit(1)
  }
}

startServer()
