import express from 'express'
import { notFound, handleError } from './middleware/errors.ts'

const app = express()
const port = Number(process.env.PORT ?? 3001)

app.use(notFound)
app.use(handleError)

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`)
})
