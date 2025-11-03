import  { DefaultSession } from "next-auth";

declare module "next-auth" {
 

  interface Session {
    user: {
      id: string;
      email: string;
      fullName: string;
    } & DefaultSession["user"];
  }
   interface User {
    id: string;
    email: string;
    fullName: string;
    
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    _id: string;
    fullName: string;
    email: string;
  }
}
