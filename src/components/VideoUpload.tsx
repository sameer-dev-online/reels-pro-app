"use client";

import {
  upload,
} from "@imagekit/next";
import { useState } from "react";
import { toast } from "react-toastify";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AxiosError } from "axios";
import { ApiResponse } from "../../types/apiResponse";
import { api } from "@/lib/axious";
import { fileUpload } from "../../types/fileUpload";
import { useRouter } from "next/navigation";


export const VideoUpload = ({onProgress,onSuccess,fileType}: fileUpload) => {
   
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const abortController = new AbortController();
  const router = useRouter()
  interface ImageKitUploadParams {
       signature: string,
        expire: number,
        token: string
        publicKey: string
    }

 
  const validateFile = (file: File) => {

    if (fileType === "video") {
      if (!file.type.startsWith("video/")) {
        toast.error("Please upload a valid video file")
        return false
      }
      const fileSizeInMbs: number = file.size / (1024 * 1024);
      if (fileSizeInMbs > 100) {
        toast.error("file size must be less then 100 mbs. ")
        return false;
      }
      return true;
    } 
    return false

  }

  const authenticator = async () => {
    
    try {
      const res = await api.get<ApiResponse>("api/upload-auth");
      const imageKitUploadParams  = res.data?.data as ImageKitUploadParams;
      return imageKitUploadParams;
    } catch (error: unknown) {
      const axiousError = error as AxiosError<ApiResponse>
      // console.log(axiousError.response?.data.message || "Missing imagekit uploading params.")
      toast.error(axiousError.response?.data.message || "Missing imagekit uploading params.")
      router.push("/login")
        return false
      }
  }

  const handleOnChange = async(e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if(!file) {
      alert("Please upload valid video file");
      return false
    }
    if(!validateFile(file)) {
     return false
    }
    try {
      setIsUploading(true)
      const {signature,expire,token,publicKey} = await authenticator() as ImageKitUploadParams;
      if(!signature || !expire || !token || !publicKey ) {
        return false
      }
      const uploadResponse = await upload({
                expire,
                token,
                signature,
                publicKey,
                file,
                fileName: file.name, 
                onProgress: (event) => {
                  if(event.lengthComputable) {
                   const percentage: number = (event.loaded / event.total) * 100
                     setProgress(Math.round(percentage));
                     onProgress(event.loaded)
                  }
                  
                },
                // Abort signal to allow cancellation of the upload if needed.
                abortSignal: abortController.signal,
            });
            // console.log("Upload response:", uploadResponse);
            onSuccess(uploadResponse);
    } catch (error: unknown) {
     
      console.log(error)
    } finally {
      setIsUploading(false)
    }
  }
  


 return (
  <div className="flex justify-center items-center  bg-[#0f1117] text-gray-100">
    <Card className="w-full max-w-md shadow-2xl border border-gray-800 bg-[#1a1d29]">
      <CardHeader>
        <CardTitle className="text-center text-xl font-semibold text-gray-100">
          Upload Your Video
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex flex-col space-y-2">
          <Label htmlFor="video" className="text-sm font-medium text-gray-300">
            Select Video File
          </Label>
          <Input
            id="video"
            type="file"
            onChange={handleOnChange}
            accept="video/*"
            disabled={isUploading}
            className="cursor-pointer border-gray-700 bg-[#11131a] text-gray-100 file:text-gray-300 file:bg-[#2a2f3a] file:border-0 file:rounded-md file:px-3 file:py-1.5 hover:file:bg-[#343b49] transition-all"
          />
        </div>

        {isUploading && (
          <Progress
            value={progress}
            className="h-2 bg-gray-800"
          />
        )}


        {progress > 0 && (
          <p className="text-center text-sm text-gray-400">
            {Math.round(progress)}% completed
          </p>
        )}
      </CardContent>
    </Card>
  </div>
);

};
