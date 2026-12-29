
import express from 'express'
import 'dotenv/config'
import connectDB from './database/db.js'
import userRoute from './routes/userRouter.js'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use(express.json())

// Routes
app.use('/api/v1/user', userRoute)

app.listen(PORT, () => {
    connectDB()
    console.log(`Server is running on Port:${PORT}`)
})
