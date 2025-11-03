import CredentialsProvider from "next-auth/providers/credentials";
import { dbConnection } from "./dbConnection";
import { userModel } from "@/Models/user";
import bcrypt from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import { signinSchema } from "@/zodSchemas/signin";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "Enter your email address",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email.trim();
        const password = credentials?.password.toString();
        const result = signinSchema.safeParse({ email, password });
        if (!result.success) {
          throw new Error(
            result.error.issues[0].message || "Email or password is missing"
          );
        }

        await dbConnection();

        const user = await userModel.findOne({ email });
        if (!user) throw new Error("User not found");

        const valid = await bcrypt.compare(password as string, user.password);
        if (!valid) throw new Error("Invalid password");

        // ✅ Must return object matching NextAuth User type
        return {
          id: user._id.toString(),
          email: user.email as string,
          fullName: user.fullName as string,
        };
      },
    }),
  ],

  
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.fullName = user.fullName as string;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.fullName = token.fullName as string;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
    error: "/login"
  },
 
  session: {
    strategy: "jwt",
    maxAge: 30 * 20 * 60 * 60,
  },
  secret: process.env.NEXTAUTH_SECRET
};
