import { Router, json } from 'express'
import * as users from '../controllers/users.controller.ts'
import { checkId } from '../controllers/params.ts'
import { validateUser } from '../middleware/users.validation.ts'

export const usersRouter = Router()

usersRouter.param('id', checkId)
usersRouter.get('/', users.listUsers)
usersRouter.get('/:id', users.getUser)
usersRouter.post('/', json(), validateUser, users.createUser)
usersRouter.patch('/:id', json(), validateUser, users.updateUser)
usersRouter.delete('/:id', users.deleteUser)
