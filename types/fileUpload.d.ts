export interface fileUpload {
    onProgress: (progress: number) => void,
    onSuccess: (res: unknown) => void,
    fileType: "video" | "image"
}