import express from 'express'
const app = express()
import dotenv from 'dotenv';
dotenv.config();
import { db } from './config/db.js'
db()
import cors from 'cors'
import AdminRouter from './Routers/AdminRouter.js'
const port = 9000
app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.use('/admin',AdminRouter)
import AIRouter from './Routers/aiRouter.js'
app.use('/search',AIRouter)
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
