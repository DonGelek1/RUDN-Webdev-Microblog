import type { Request, Response } from 'express'
import * as posts from '../services/posts.service.ts'
import { positiveInt } from './params.ts'

export async function listPosts(req: Request, res: Response) {
  const authorId = positiveInt(req.query.authorId)
  const page = positiveInt(req.query.page ?? '1')
  const limit = positiveInt(req.query.limit ?? '10')
  const sortValue = req.query.sort ?? 'new'
  const sort = typeof sortValue === 'string' ? sortValue.trim() : ''
  const q = req.query.q ?? ''

  if (req.query.authorId !== undefined && authorId === undefined) {
    res.status(400).json({ error: 'Некорректный authorId' })
    return
  }
  if (!page || !limit || limit > 50) {
    res.status(400).json({ error: 'Страницы начинаются с 1, размер страницы от 1 до 50' })
    return
  }
  if (sort !== 'new' && sort !== 'old' && sort !== 'title') {
    res.status(400).json({ error: 'Выберите сортировку new, old или title' })
    return
  }
  if (typeof q !== 'string' || q.includes('\0')) {
    res.status(400).json({ error: 'Некорректная строка поиска' })
    return
  }

  res.json(await posts.listPosts({ authorId, q: q.trim(), sort, page, limit }))
}

export async function getPost(_req: Request, res: Response) {
  const post = await posts.getPost(res.locals.id)
  if (!post) {
    res.status(404).json({ error: 'Пост не найден' })
    return
  }
  res.json(post)
}

export async function createPost(req: Request, res: Response) {
  const post = await posts.createPost(req.body, req.body.authorId)
  if (!post) {
    res.status(400).json({ error: 'Автор не найден' })
    return
  }
  res.status(201).json(post)
}

export async function updatePost(req: Request, res: Response) {
  const post = await posts.updatePost(res.locals.id, req.body)
  if (!post) {
    res.status(404).json({ error: 'Пост не найден' })
    return
  }
  res.json(post)
}

export async function deletePost(_req: Request, res: Response) {
  if (!await posts.deletePost(res.locals.id)) {
    res.status(404).json({ error: 'Пост не найден' })
    return
  }
  res.status(204).end()
}
