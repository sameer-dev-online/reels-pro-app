 import * as z from "zod"; 

 export const signinSchema = z.object({
    email: z.email("Please enter valid email address."),
    password:  z.string().min(8,"Password must be at least 8 characters.").max(20, "Password cannot exceed 20 characters.")
 })