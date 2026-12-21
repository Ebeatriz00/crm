export type User = {
  id: string
  email: string
  fullName: string
  role: 'Admin' | 'Approver' | 'User'
}

export type Session = {
  accessToken: string
  expiresAt: string
  user: User
}
