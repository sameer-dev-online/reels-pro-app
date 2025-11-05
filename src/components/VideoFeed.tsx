"use client";
import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";
import { videoInterface } from "@/Models/video";
import { AxiosError } from "axios";
import { ApiResponse } from "../../types/apiResponse";
import { toast } from "react-toastify";
import { api } from "@/lib/axious";
import { motion } from "framer-motion";
import { VideoOff } from "lucide-react";
import VideoSkeleton from "./VideoSkeleton";
// const videos = [
//   {
//     id: 1,
//     url: "https://ik.imagekit.io/your_imagekit_id/video1.mp4",
//     caption: "Exploring the mountains 🏔️",
//     user: "sameer.dev",
//   },
//   {
//     id: 2,
//     url: "https://ik.imagekit.io/your_imagekit_id/video2.mp4",
//     caption: "Coding late night 💻",
//     user: "reactjslover",
//   },
// ];

export default function VideoFeed() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [videos, setVideo] = useState<videoInterface[] | null>(null)
    const [loading, setLoading] = useState<boolean>(false)
    const getVideo = async () => {
        setLoading(true);
        try {
            const res = await api.get<ApiResponse>("/api/video")
            if (res.data.success || res.data?.data) {
                setVideo(res.data?.data as videoInterface[] | null)
                toast.success(res.data.message || "videos fetch successfully.")
            }
        } catch (error: unknown) {
            const axiousError = error as AxiosError<ApiResponse>
            toast.error(axiousError.response?.data.message || "Videos fetch failed.")
        } finally {
             setLoading(false);
        }
    }

    useEffect(() => {
        getVideo()
    }, [])
    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const scrollTop = e.currentTarget.scrollTop;
        const height = window.innerHeight;
        const newIndex = Math.round(scrollTop / height);
        setActiveIndex(newIndex);
    };
    if(loading) {
        return <>
           <div className="h-screen overflow-hidden">
                <VideoSkeleton />
            </div>
        </>
    }

    return (
        <div
            onScroll={handleScroll}
            className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-black"
        >
            
            {videos ? videos.map((video, index) => (
                <div key={video._id} className="snap-start h-screen flex justify-center items-center">
                    <VideoCard video={video} isActive={index === activeIndex} />
                </div>
            )) : <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center"
                >
                    <VideoOff className="w-14 h-14 text-gray-500 mb-4" />
                    <h2 className="text-3xl font-semibold mb-2">Videos not found</h2>
                    <p className="text-gray-400 text-sm">Upload your first reel to get started 🎬</p>
                </motion.div>
            </div>}
        </div>
    );
}
