import type { NextFunction, Request, Response } from 'express'

export function validateAuthor(req: Request, res: Response, next: NextFunction) {
  const authorId = req.body?.authorId
  if (!Number.isSafeInteger(authorId) || authorId <= 0) {
    res.status(400).json({ error: 'authorId должен быть целым положительным числом' })
    return
  }
  next()
}
