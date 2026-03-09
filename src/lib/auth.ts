import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

/**
 * Mock users for development (no database required)
 * TODO: Replace with Prisma adapter when database is available
 */
const mockUsers = [
  {
    id: '1',
    email: 'beky@flowers.com',
    password: 'password123',
    name: 'Beky',
    role: 'admin' as const,
  },
  {
    id: '2',
    email: 'customer@example.com',
    password: 'password123',
    name: 'Test Customer',
    role: 'customer' as const,
  },
]

/**
 * Check if email is admin
 * TODO: Replace with proper RBAC when database is available
 */
export function isAdminEmail(email: string): boolean {
  return email === 'beky@flowers.com'
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Mock user lookup - TODO: Replace with Prisma query
        const user = mockUsers.find(
          (u) => u.email === credentials.email && u.password === credentials.password
        )

        if (user) {
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          }
        }

        return null
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  pages: {
    // We don't need custom pages - we use modal dialogs
    // signIn: '/auth/signin',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
  },
}
