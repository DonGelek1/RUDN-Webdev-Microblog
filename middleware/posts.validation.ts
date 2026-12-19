import type { NextFunction, Request, Response } from 'express'
import { trimText, validText } from './validation.ts'

export function validatePost(req: Request, res: Response, next: NextFunction) {
  const title = req.body?.title
  const body = req.body?.body
  const creating = req.method === 'POST'

  if (title === undefined && body === undefined) {
    res.status(400).json({ error: 'Укажите заголовок или текст поста' })
    return
  }

  if (creating || title !== undefined) {
    const value = trimText(title)
    if (!validText(value, 100)) {
      res.status(400).json({ error: 'Заголовок должен содержать от 1 до 100 символов' })
      return
    }
    req.body.title = value
  }

  if (creating || body !== undefined) {
    const value = trimText(body)
    if (!validText(value, 5000)) {
      res.status(400).json({ error: 'Текст поста должен содержать от 1 до 5000 символов' })
      return
    }
    req.body.body = value
  }

  next()
}
