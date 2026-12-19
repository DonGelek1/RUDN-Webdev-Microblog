export type PostData = {
  title: string
  body: string
}

export type Post = PostData & {
  id: number
  author: {
    id: number
    displayName: string
  }
  commentsCount: number
  createdAt: string
}
