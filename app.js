import express from 'express';
import env from 'dotenv';
import jwt from 'jsonwebtoken';
import bodyParser from 'body-parser';

import router from './routes/router.js'
import rateLimit from 'express-rate-limit';
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser';
const app = express()

let limiter = rateLimit ({
    max: 1000,
    windowMs: 60 * 60 * 1000,
    message: 'We have recieved too many requests from this IP. Please try again in 1 hour.'
})

app.use('/', limiter)

app.use(cors({
    origin: ['http://localhost:3000'],
    credentials: true
}))

app.use(helmet())
app.use(cookieParser())
const PORT = 3006
env.config()

app.set("view engine", "ejs")
app.use(bodyParser.urlencoded({extended: true}))
app.use(express.static("public"))

app.use('/', router)
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})