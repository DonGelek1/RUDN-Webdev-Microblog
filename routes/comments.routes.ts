import { Router, json } from 'express'
import * as comments from '../controllers/comments.controller.ts'
import { checkId } from '../controllers/params.ts'
import { validateAuthor } from '../middleware/validateAuthor.ts'
import { validateComment } from '../middleware/comments.validation.ts'

export const commentsRouter = Router()

commentsRouter.param('postId', checkId)
commentsRouter.param('id', checkId)
commentsRouter.get('/posts/:postId/comments', comments.listComments)
commentsRouter.post('/posts/:postId/comments', json(), validateComment, validateAuthor, comments.createComment)
commentsRouter.patch('/comments/:id', json(), validateComment, comments.updateComment)
commentsRouter.delete('/comments/:id', comments.deleteComment)
