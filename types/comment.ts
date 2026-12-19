export type Comment = {
  id: number
  postId: number
  body: string
  author: {
    id: number
    displayName: string
  }
  createdAt: string
}
