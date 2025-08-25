import express from "express"
const app =  express()

import authRoutes from "./routes/authRouter"
import userRoutes from './routes/userRouter'
import driverRoutes from "./routes/driverRouter"
import adminRoutes from "./routes/adminRouter"

import errormiddleware from "./middlewares/error.middleware"
import cookieParser from "cookie-parser"
import cors from "cors"




// app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}))

app.use('/api/auth',authRoutes)
app.use("/api/user",userRoutes)
app.use("/api/driver",driverRoutes)
app.use("/api/admin",adminRoutes)

app.use(errormiddleware)

export default app
