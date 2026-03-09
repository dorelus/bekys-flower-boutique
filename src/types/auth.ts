/** User session data */
export type User = {
  id: string
  email: string
  name: string
}

/** Auth state for client-side */
export type AuthState = {
  user: User | null
  isAuthenticated: boolean
}
