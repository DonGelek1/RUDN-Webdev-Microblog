import { DatabaseError } from 'pg'
import { pool } from '../db/pool.ts'
import type { User, UserData } from '../types/user.ts'

type UserRow = {
  id: number
  email: string
  display_name: string
  created_at: Date
}

function userFromRow(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    createdAt: row.created_at.toISOString()
  }
}

export async function listUsers() {
  const result = await pool.query<UserRow>(
    'SELECT id, email, display_name, created_at FROM users ORDER BY id'
  )
  return result.rows.map(userFromRow)
}

export async function getUser(id: number) {
  const result = await pool.query<UserRow>(
    'SELECT id, email, display_name, created_at FROM users WHERE id = $1::bigint',
    [id]
  )
  if (result.rows[0]) return userFromRow(result.rows[0])
}

export async function createUser(data: UserData) {
  try {
    const result = await pool.query<UserRow>(
      `INSERT INTO users (email, display_name) VALUES ($1, $2)
       RETURNING id, email, display_name, created_at`,
      [data.email, data.displayName]
    )
    return userFromRow(result.rows[0])
  } catch (error) {
    if (error instanceof DatabaseError && error.code === '23505') return 'emailTaken'
    throw error
  }
}

export async function updateUser(id: number, data: Partial<UserData>) {
  try {
    const result = await pool.query<UserRow>(
      `UPDATE users
       SET email = COALESCE($2, email), display_name = COALESCE($3, display_name)
       WHERE id = $1::bigint
       RETURNING id, email, display_name, created_at`,
      [id, data.email, data.displayName]
    )
    if (result.rows[0]) return userFromRow(result.rows[0])
  } catch (error) {
    if (error instanceof DatabaseError && error.code === '23505') return 'emailTaken'
    throw error
  }
}

export async function deleteUser(id: number) {
  const result = await pool.query('DELETE FROM users WHERE id = $1::bigint', [id])
  return result.rowCount === 1
}
