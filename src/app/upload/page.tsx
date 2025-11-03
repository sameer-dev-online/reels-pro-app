"use client"
import React from 'react'
import { useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import { videoSchema } from '@/zodSchemas/video'
import z from "zod"
function UploadPage() {

   const form = useForm<z.infer<typeof videoSchema>>({
    resolver: zodResolver(videoSchema),
    defaultValues: {
        title: "",
        description:"",
        quality: 100
    }

   })
  return (
    <div> upload page</div>
  )
}

export default UploadPage