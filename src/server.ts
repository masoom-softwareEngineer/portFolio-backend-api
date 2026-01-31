import express from 'express'
const app = express()
import { db } from './config/db.js'
db()
const port = 9000
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
