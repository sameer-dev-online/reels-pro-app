"use client";
import { motion } from "framer-motion";
import { videoInterface } from "@/Models/video";
import VideoPlayer from "./VideoPlayer";

export default function VideoCard({
  video,
  isActive,
}: {
  video: videoInterface;
  isActive: boolean;
}) {
  if (!video) return null;

  return (
    <div className="relative w-full h-full mt-10 flex justify-center items-center bg-black">
      {/* Video wrapper with fixed aspect ratio */}
      <div className="relative aspect-[9/16] w-[90vw] max-w-[400px] h-full overflow-hidden rounded-2xl shadow-lg">
        <VideoPlayer src={video.videoUrl} isActive={isActive} />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

        {/* Bottom Text Info */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="absolute bottom-5 left-3 right-3 sm:bottom-6 sm:left-4 sm:right-4 z-20"
        >
          <div className="backdrop-blur-md bg-white/10 rounded-xl p-2 sm:p-3 border border-white/20 shadow-md text-white">
            {/* Title */}
            <h3
              className="
                text-base sm:text-lg md:text-xl 
                font-semibold tracking-wide leading-tight
                line-clamp-1 drop-shadow-md
              "
            >
              {video.title}
            </h3>

            {/* Description */}
            <p
              className="
                text-xs sm:text-sm md:text-base 
                text-gray-200/90 mt-1 sm:mt-2
                leading-snug line-clamp-2
              "
            >
              {video.description}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
