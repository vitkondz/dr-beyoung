import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser';
import { connectDB } from './config/db.js'

import authRouter from './routes/auth.js'
import blogRouter from './routes/blog.js'
import uploadRouter from './routes/upload.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors({
  origin: process.env.CLIENT_URL,      // frontend domain
  credentials: true                     // cho phép cookie gửi đi
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.raw())
app.use(cookieParser());

connectDB()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('/api/upload', uploadRouter)
app.use('/api/auth', authRouter)
app.use('/api/blog', blogRouter)

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`)
})