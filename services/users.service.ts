import * as users from '../repositories/users.repository.ts'
import type { UserData } from '../types/user.ts'

export function listUsers() {
  return users.listUsers()
}

export function getUser(id: number) {
  return users.getUser(id)
}

export function createUser(data: UserData) {
  return users.createUser(data)
}

export function updateUser(id: number, data: Partial<UserData>) {
  return users.updateUser(id, data)
}

export function deleteUser(id: number) {
  return users.deleteUser(id)
}
