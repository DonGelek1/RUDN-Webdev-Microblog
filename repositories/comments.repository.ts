import { DatabaseError } from 'pg'
import { pool } from '../db/pool.ts'
import type { Comment } from '../types/comment.ts'

type CommentRow = {
  id: number
  post_id: number
  body: string
  author_id: number
  display_name: string
  created_at: Date
}

function commentFromRow(row: CommentRow): Comment {
  return {
    id: row.id,
    postId: row.post_id,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    createdAt: row.created_at.toISOString()
  }
}

export async function listComments(postId: number) {
  const result = await pool.query<CommentRow>(
    `SELECT c.id, c.post_id, c.body, c.author_id, u.display_name, c.created_at
     FROM comments c
     JOIN users u ON u.id = c.author_id
     WHERE c.post_id = $1::bigint
     ORDER BY c.created_at, c.id`,
    [postId]
  )
  return result.rows.map(commentFromRow)
}

const returningComment = `
  RETURNING id, post_id, body, author_id, created_at,
    (SELECT display_name FROM users WHERE id = comments.author_id) AS display_name`

export async function createComment(postId: number, body: string, authorId: number) {
  try {
    const result = await pool.query<CommentRow>(
      `INSERT INTO comments (post_id, body, author_id) VALUES ($1, $2, $3)
       ${returningComment}`,
      [postId, body, authorId]
    )
    return commentFromRow(result.rows[0])
  } catch (error) {
    if (error instanceof DatabaseError && error.code === '23503') {
      if (error.constraint === 'comments_post_id_fkey') return 'postNotFound'
      return 'authorNotFound'
    }
    throw error
  }
}

export async function updateComment(id: number, body: string) {
  const result = await pool.query<CommentRow>(
    `UPDATE comments SET body = $2 WHERE id = $1::bigint ${returningComment}`,
    [id, body]
  )
  if (result.rows[0]) return commentFromRow(result.rows[0])
}

export async function deleteComment(id: number) {
  const result = await pool.query('DELETE FROM comments WHERE id = $1::bigint', [id])
  return result.rowCount === 1
}
