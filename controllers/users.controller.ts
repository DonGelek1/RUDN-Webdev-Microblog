import type { Request, Response } from 'express'
import * as users from '../services/users.service.ts'

export async function listUsers(_req: Request, res: Response) {
  res.json(await users.listUsers())
}

export async function getUser(_req: Request, res: Response) {
  const user = await users.getUser(res.locals.id)
  if (!user) {
    res.status(404).json({ error: 'Пользователь не найден' })
    return
  }
  res.json(user)
}

export async function createUser(req: Request, res: Response) {
  const user = await users.createUser(req.body)
  if (user === 'emailTaken') {
    res.status(409).json({ error: 'Эта почта уже занята' })
    return
  }
  res.status(201).json(user)
}

export async function updateUser(req: Request, res: Response) {
  const user = await users.updateUser(res.locals.id, req.body)
  if (!user) {
    res.status(404).json({ error: 'Пользователь не найден' })
    return
  }
  if (user === 'emailTaken') {
    res.status(409).json({ error: 'Эта почта уже занята' })
    return
  }
  res.json(user)
}

export async function deleteUser(_req: Request, res: Response) {
  if (!await users.deleteUser(res.locals.id)) {
    res.status(404).json({ error: 'Пользователь не найден' })
    return
  }
  res.status(204).end()
}
