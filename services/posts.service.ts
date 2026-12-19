import * as posts from '../repositories/posts.repository.ts'
import type { PostData, PostFilters } from '../types/post.ts'

export function listPosts(filters: PostFilters) {
  return posts.listPosts(filters)
}

export function getPost(id: number) {
  return posts.getPost(id)
}

export async function createPost(data: PostData, authorId: number) {
  if (authorId > 2147483647) return
  const id = await posts.createPost(data, authorId)
  if (id !== undefined) return posts.getPost(id)
}

export async function updatePost(id: number, data: Partial<PostData>) {
  if (await posts.updatePost(id, data)) return posts.getPost(id)
}

export function deletePost(id: number) {
  return posts.deletePost(id)
}
