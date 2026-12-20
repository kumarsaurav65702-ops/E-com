import express from 'express'
import 'dotenv/config'
import connectDB from './database/db.js'
import userRoute from './routes/userRouter.js'
const app = express()
const PORT = process.env.PORT

//middleware
app.use(express.json())

app.use('/api/v1/user', userRoute)

app.listen(PORT, ()=>{
    connectDB()
    console.log(`server is running on Port:${PORT}`);
    
})