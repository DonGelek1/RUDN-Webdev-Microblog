import type { NextFunction, Request, Response } from 'express'
import { trimText, validText } from './validation.ts'

export function validateUser(req: Request, res: Response, next: NextFunction) {
  const email = req.body?.email
  const displayName = req.body?.displayName
  const creating = req.method === 'POST'

  if (email === undefined && displayName === undefined) {
    res.status(400).json({ error: 'Укажите почту или имя пользователя' })
    return
  }

  if (creating || email !== undefined) {
    const value = trimText(email)
    if (!/^[^@\s]+@[^@\s]+$/.test(value)) {
      res.status(400).json({ error: 'Некорректная почта' })
      return
    }
    req.body.email = value
  }

  if (creating || displayName !== undefined) {
    const value = trimText(displayName)
    if (!validText(value, 50)) {
      res.status(400).json({ error: 'Имя должно содержать от 1 до 50 символов' })
      return
    }
    req.body.displayName = value
  }

  next()
}
