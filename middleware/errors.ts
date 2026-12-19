import type { NextFunction, Request, Response } from 'express'

export function notFound(_req: Request, res: Response) {
  res.status(404).json({ error: 'Адрес не найден' })
}

export function handleError(error: unknown, _req: Request, res: Response, next: NextFunction) {
  if (res.headersSent) {
    next(error)
    return
  }
  if (error instanceof SyntaxError || error instanceof URIError) {
    res.status(400).json({ error: 'Некорректный запрос' })
    return
  }
  res.status(500).json({ error: 'Ошибка сервера' })
}
