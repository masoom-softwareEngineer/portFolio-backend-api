import express from 'express'
const app = express()
import dotenv from 'dotenv';
dotenv.config();
import { db } from './config/db.js'
db()
import cors from 'cors'
import AdminRouter from './Routers/AdminRouter.js'
import AIRouter from './Routers/aiRouter.js'
import authRouter from './Routers/AuthenticationRouter.js';
const PORT = Number(process.env.PORT) || 9000
app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.use('/admin',AdminRouter)
app.use('/search',AIRouter)
app.use('/auth', authRouter)
app.listen(PORT,'0.0.0.0', () => {
  console.log(`Server is Live on Port:  ${PORT}`)
})
export default app;
