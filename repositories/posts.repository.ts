import { DatabaseError } from 'pg'
import { pool } from '../db/pool.ts'
import type { Post, PostData, PostFilters } from '../types/post.ts'

type PostRow = {
  id: number
  title: string
  body: string
  author_id: number
  display_name: string
  comments_count: number
  created_at: Date
}

function postFromRow(row: PostRow): Post {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    commentsCount: row.comments_count,
    createdAt: row.created_at.toISOString()
  }
}

const selectPosts = `
  SELECT p.id, p.title, p.body, p.author_id, u.display_name, p.created_at,
         COUNT(c.id)::int AS comments_count
  FROM posts p
  JOIN users u ON u.id = p.author_id
  LEFT JOIN comments c ON c.post_id = p.id`

const sortOptions = {
  new: 'p.created_at DESC, p.id DESC',
  old: 'p.created_at ASC, p.id ASC',
  title: 'p.title ASC, p.id ASC'
}

export async function listPosts(filters: PostFilters) {
  const { authorId, q, sort, page, limit } = filters
  const conditions: string[] = []
  const values: (string | number)[] = [limit, (page - 1) * limit]

  if (authorId !== undefined) {
    values.push(authorId)
    conditions.push(`p.author_id = $${values.length}::bigint`)
  }
  if (q) {
    values.push(q)
    conditions.push(`strpos(lower(p.title), lower($${values.length})) > 0`)
  }

  const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : ''
  const result = await pool.query<PostRow>(
    `${selectPosts}
     ${where}
     GROUP BY p.id, u.id
     ORDER BY ${sortOptions[sort]}
     LIMIT $1 OFFSET $2`,
    values
  )
  return result.rows.map(postFromRow)
}

export async function getPost(id: number) {
  const result = await pool.query<PostRow>(
    `${selectPosts} WHERE p.id = $1::bigint GROUP BY p.id, u.id`,
    [id]
  )
  if (result.rows[0]) return postFromRow(result.rows[0])
}

export async function createPost(data: PostData, authorId: number) {
  try {
    const result = await pool.query<{ id: number }>(
      'INSERT INTO posts (title, body, author_id) VALUES ($1, $2, $3) RETURNING id',
      [data.title, data.body, authorId]
    )
    return result.rows[0].id
  } catch (error) {
    if (error instanceof DatabaseError && error.code === '23503') return
    throw error
  }
}

export async function updatePost(id: number, data: Partial<PostData>) {
  const result = await pool.query(
    `UPDATE posts SET title = COALESCE($2, title), body = COALESCE($3, body)
     WHERE id = $1::bigint`,
    [id, data.title, data.body]
  )
  return result.rowCount === 1
}

export async function deletePost(id: number) {
  const result = await pool.query('DELETE FROM posts WHERE id = $1::bigint', [id])
  return result.rowCount === 1
}

export async function postExists(id: number) {
  const result = await pool.query<{ id: number }>(
    'SELECT id FROM posts WHERE id = $1::bigint',
    [id]
  )
  return result.rowCount === 1
}
