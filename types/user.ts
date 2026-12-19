export type UserData = {
  email: string
  displayName: string
}

export type User = UserData & {
  id: number
  createdAt: string
}
