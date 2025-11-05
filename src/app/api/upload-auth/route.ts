// File: app/api/upload-auth/route.ts
import { authOptions } from "@/lib/auth";
import { getUploadAuthParams } from "@imagekit/next/server"
import { getServerSession } from "next-auth";

export async function GET() {
    const session = await getServerSession(authOptions)
    if(!session?.user) {
        return Response.json(
        {success: false,
         status: 400,
         message: "unAutorized request please login for upload video."
        }, {
        status: 400
        }
        
    )
    }
     const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY as string;
    const imageKitAuthParam  = getUploadAuthParams({
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string, 
        publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY as string,
      
    })
    const {signature, expire, token} = imageKitAuthParam;
    return Response.json(
        {status: 200,
         success: true,
         message : "Upload parameters generated.",
         data: {
        signature,
        expire,
        token,
        publicKey
    }
        },
       {status:200}

    )
}