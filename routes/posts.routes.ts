import { Router, json } from 'express'
import * as posts from '../controllers/posts.controller.ts'
import { checkId } from '../controllers/params.ts'
import { validateAuthor } from '../middleware/validateAuthor.ts'
import { validatePost } from '../middleware/posts.validation.ts'

export const postsRouter = Router()

postsRouter.param('id', checkId)
postsRouter.get('/', posts.listPosts)
postsRouter.get('/:id', posts.getPost)
postsRouter.post('/', json(), validatePost, validateAuthor, posts.createPost)
postsRouter.patch('/:id', json(), validatePost, posts.updatePost)
postsRouter.delete('/:id', posts.deletePost)
