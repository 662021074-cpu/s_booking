import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // 🔥 Mock Users

        // Admin
        if (
          credentials?.username === "admin" &&
          credentials?.password === "1234"
        ) {
          return {
            id: "1",
            name: "Admin",
            role: "admin",
          };
        }

        // Normal User
        if (
          credentials?.username === "user" &&
          credentials?.password === "1234"
        ) {
          return {
            id: "2",
            name: "User",
            role: "user",
          };
        }

        return null;
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };