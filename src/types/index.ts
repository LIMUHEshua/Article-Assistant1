export interface User {
  id: string
  username: string
  email: string
  avatar?: string
}

export interface PromptTemplate {
  id: string
  name: string
  description: string
  content: string
  variables: string[]
  isPublic: boolean
  userId: string
  createdAt: string
}

export interface Article {
  id: string
  title: string
  content: string
  platform: string
  status: 'draft' | 'published'
  createdAt: string
  updatedAt: string
}