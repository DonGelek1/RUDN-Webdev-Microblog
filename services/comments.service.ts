import * as comments from '../repositories/comments.repository.ts'
import { postExists } from '../repositories/posts.repository.ts'

export async function listComments(postId: number) {
  if (!await postExists(postId)) return
  return comments.listComments(postId)
}

export async function createComment(postId: number, body: string, authorId: number) {
  if (!await postExists(postId)) return 'postNotFound'
  if (authorId > 2147483647) return 'authorNotFound'
  return comments.createComment(postId, body, authorId)
}

export function updateComment(id: number, body: string) {
  return comments.updateComment(id, body)
}

export function deleteComment(id: number) {
  return comments.deleteComment(id)
}
