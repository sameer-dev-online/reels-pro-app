"use client"
import React, { useState } from 'react'
import { useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import { videoSchema } from '@/zodSchemas/video'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { VideoUpload } from '@/components/VideoUpload'
import z from "zod"
import { UploadResponse } from '@imagekit/next'
import { AxiosError } from 'axios'
import { ApiResponse } from '../../../types/apiResponse'
import { toast } from 'react-toastify'
import { api } from '@/lib/axious'
import { Spinner } from "@/components/ui/spinner"
import { useRouter } from 'next/navigation'
function UploadPage() {
  const [uploading,setIsUploading] = useState<boolean>(false)
  const [uploadResponse, setUploadResponse] = useState<UploadResponse | null>(null)
 type VideoFormType = z.infer<typeof videoSchema>;
   const form = useForm<VideoFormType>({
    resolver: zodResolver(videoSchema),
    defaultValues: {
        title: "",
        description:"",
        quality: 100
    }

   });
   const router = useRouter()
    const onSuccess = (response: UploadResponse) => {
    if(response) {
      setUploadResponse(response)
    }
  }
   const onSubmit = async(values: VideoFormType) => {
    setIsUploading(true)
    if(!uploadResponse?.url) {
      toast.error("Please select a video file.")
      return false
    }
    const videoUrl = uploadResponse.url;
    const thumbnailUrl = `${videoUrl}/ik-thumbnail.jpg?tr=so-2`
    try {
      const res = await api.post<ApiResponse>("/api/video", {
        title: values.title,
        description: values.description,
        videoUrl,
        thumbnailUrl,
        transformation: {
          quality: values.quality
        },
        
      })
      if(res.data?.success) {
         toast.success(res.data.message || "Video successfully uploaded")
         router.replace("/")
      }
    } catch (error: unknown) {
      const axiousError = error as AxiosError<ApiResponse>
      toast.error(axiousError.response?.data.message || "Video upload failed.")
    } finally {
      setIsUploading(false)
    }
  };

  const onProgress = (progress: number) => {
    console.log(progress)
  }

  
  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Card className="w-full max-w-lg border-gray-800 bg-gray-900 text-white shadow-2xl">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-purple-400">
            Upload New Reel
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6"
            >
              {/* Title */}
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter reel title..."
                        {...field}
                        className="bg-gray-800 border-gray-700 focus:border-purple-500 focus:ring-purple-500 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Write a short description..."
                        {...field}
                        className="bg-gray-800 border-gray-700 focus:border-purple-500 focus:ring-purple-500 text-white min-h-[100px]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Quality */}
              <FormField
                control={form.control}
                name="quality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quality (1–100)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="e.g. 80"
                        {...field}
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                        className="bg-gray-800 border-gray-700 focus:border-purple-500 focus:ring-purple-500 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <VideoUpload onProgress={onProgress} fileType='video' onSuccess={onSuccess}/>

              {/* Submit Button */}
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-all rounded-lg"
                  disabled = {!uploadResponse?.url}
                >
                  {uploading ? <>
                    Uploading <Spinner className="size-6 text-white" />
                  </> : "Upload reel"}
                </Button>
                
              </motion.div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

export default UploadPage