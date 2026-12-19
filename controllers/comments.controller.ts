import type { Request, Response } from 'express'
import * as comments from '../services/comments.service.ts'

export async function listComments(_req: Request, res: Response) {
  const list = await comments.listComments(res.locals.id)
  if (!list) {
    res.status(404).json({ error: 'Пост не найден' })
    return
  }
  res.json(list)
}

export async function createComment(req: Request, res: Response) {
  const comment = await comments.createComment(res.locals.id, req.body.body, req.body.authorId)
  if (comment === 'postNotFound') {
    res.status(404).json({ error: 'Пост не найден' })
    return
  }
  if (comment === 'authorNotFound') {
    res.status(400).json({ error: 'Автор не найден' })
    return
  }
  res.status(201).json(comment)
}

export async function updateComment(req: Request, res: Response) {
  const comment = await comments.updateComment(res.locals.id, req.body.body)
  if (!comment) {
    res.status(404).json({ error: 'Комментарий не найден' })
    return
  }
  res.json(comment)
}

export async function deleteComment(_req: Request, res: Response) {
  if (!await comments.deleteComment(res.locals.id)) {
    res.status(404).json({ error: 'Комментарий не найден' })
    return
  }
  res.status(204).end()
}
