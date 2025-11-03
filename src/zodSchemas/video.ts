 import * as z from "zod"; 

 export const videoSchema = z.object({
    title: z.string().min(5,"Video title should be atleast 5 characters."),
    description: z.string().min(10, "Video description should be atleast 10 characters long."),
    quality: z.number().min(50,"Please enter minumum quality atleast 50").max(100, "video quality Above 100 not allowed"),
 })