import { UploadResponse } from "@imagekit/next";

export interface fileUpload {
    onProgress: (progress: number) => void,
    onSuccess: (res: UploadResponse) => void,
    fileType: "video" | "image"
}