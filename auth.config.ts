import type { NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { compare } from 'bcryptjs';

const adminPassword = process.env.ADMIN_PASSWORD_HASH || '';

export const authConfig = {
  providers: [
    Credentials({
      async authorize(credentials) {
        if (!credentials?.password) {
          return null;
        }

        try {
          // Simple password check - in production use a real user database
          const isValid = await compare(
            credentials.password as string,
            adminPassword
          );

          if (isValid) {
            return {
              id: 'admin',
              name: 'Admin',
              email: 'admin@ustoppable.local',
            };
          }

          return null;
        } catch (error) {
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    async jwt({ token }) {
      token.role = 'admin';
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      return session;
    },
  },
} satisfies NextAuthConfig;
