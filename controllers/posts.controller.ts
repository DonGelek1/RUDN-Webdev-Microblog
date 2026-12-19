import type { Request, Response } from 'express'
import * as posts from '../services/posts.service.ts'

export async function listPosts(_req: Request, res: Response) {
  res.json(await posts.listPosts())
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
