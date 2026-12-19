import type { NextFunction, Request, Response } from 'express'
import { trimText, validText } from './validation.ts'

export function validateComment(req: Request, res: Response, next: NextFunction) {
  const body = trimText(req.body?.body)
  if (!validText(body, 1000)) {
    res.status(400).json({ error: 'Комментарий должен содержать от 1 до 1000 символов' })
    return
  }
  req.body.body = body
  next()
}
