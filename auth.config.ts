import type { AuthConfig } from "next-auth"

export const authConfig = {
  providers: [],
  pages: {
    signIn: '/login',
  },
  session: { strategy: "jwt" },
  callbacks: {
    authorized({ token, request: { nextUrl } }) {
      const isLoggedIn = !!token
      const isOnDashboard = nextUrl.pathname.startsWith('/admin')
      if (isOnDashboard) {
        if (isLoggedIn) return true
        return false
      } else if (nextUrl.pathname.startsWith('/api/auth/signin')) {
        return false
      }
      return true
    },
  },
} satisfies AuthConfig
