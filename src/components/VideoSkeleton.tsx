"use client";
import { motion } from "framer-motion";

export default function VideoSkeleton() {
  return (
    <div className="relative flex justify-center items-center w-full h-screen bg-black overflow-hidden">
      {/* Centered video container with 9:16 ratio */}
      <div className="relative aspect-[9/16] w-[90vw] max-w-[400px] rounded-2xl overflow-hidden shadow-lg">
        {/* Fake video shimmer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-black"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Bottom user info skeleton */}
        <div className="absolute bottom-6 left-4 space-y-2 z-10">
          <div className="h-4 w-24 bg-gray-700/80 rounded-full animate-pulse" />
          <div className="h-3 w-40 bg-gray-700/80 rounded-full animate-pulse" />
        </div>

        {/* Right-side icons skeleton */}
        <div className="absolute right-4 bottom-20 flex flex-col items-center gap-4 z-10">
          <div className="w-10 h-10 bg-gray-700/80 rounded-full animate-pulse" />
          <div className="w-10 h-10 bg-gray-700/80 rounded-full animate-pulse" />
          <div className="w-10 h-10 bg-gray-700/80 rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}
