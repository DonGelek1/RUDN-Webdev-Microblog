import type { NextFunction, Request, Response } from 'express'

export function positiveInt(value: unknown) {
  if (typeof value !== 'string' || !/^\d+$/.test(value.trim())) return
  const number = Number(value)
  if (Number.isSafeInteger(number) && number > 0) return number
}

export function checkId(_req: Request, res: Response, next: NextFunction, value: string) {
  const id = positiveInt(value)
  if (id === undefined) {
    res.status(400).json({ error: 'Нужен целый положительный идентификатор' })
    return
  }
  res.locals.id = id
  next()
}
