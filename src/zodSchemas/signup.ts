import { z } from "zod";

export const signupSchema = z
  .object({
    email: z.email("Invalid email address."),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(20, "Password cannot exceed 20 characters."),
    confirmPassword: z.string(),
    fullName: z.string().min(6,"Full name should be atleast 6 characters.")
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"], // <-- ye error confirmPassword field pe show karega
    message: "Passwords do not match",
  });
