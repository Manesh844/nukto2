import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { users } from "@/lib/mock-data";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        login: { label: "Email or Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const login = credentials?.login?.toLowerCase();
        const password = credentials?.password || "";
        const user = users.find((item) => item.email.toLowerCase() === login || item.username.toLowerCase() === login);
        const demoPasswordHash = await bcrypt.hash("password123", 10);
        const valid = user && (await bcrypt.compare(password, demoPasswordHash));
        if (!user || !valid) return null;
        return { id: user.id, name: user.fullName, email: user.email };
      }
    })
  ],
  pages: {
    signIn: "/login"
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user) {
        session.user.name = token.name;
      }
      return session;
    }
  }
};
