"use client";
import { useEffect, useRef, useImperativeHandle, forwardRef } from "react";
import videojs from "video.js";
import type Player from "video.js/dist/types/player";
import "video.js/dist/video-js.css";

export interface VideoPlayerRef {
  play: () => void;
  pause: () => void;
  getPlayer: () => Player | null;
}

interface VideoPlayerProps {
  src: string;
  isActive?: boolean;
}

const VideoPlayer = forwardRef<VideoPlayerRef, VideoPlayerProps>(
  ({ src, isActive }, ref) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const playerRef = useRef<Player | null>(null);

    // Expose methods to parent
    useImperativeHandle(ref, () => ({
      play: () => playerRef.current?.play(),
      pause: () => playerRef.current?.pause(),
      getPlayer: () => playerRef.current,
    }));

    useEffect(() => {
      const timeout = setTimeout(() => {
        if (!playerRef.current && videoRef.current) {
          const player = videojs(videoRef.current, {
            autoplay: false,
            muted: true,
            controls: true,
            responsive: true,
            fluid: true,
            preload: "auto",
            aspectRatio: "9:16",
            sources: [{ src, type: "video/mp4" }],
          });

          playerRef.current = player;

          player.ready(() => {
            console.log("✅ Video.js player is ready");
          });

          player.on("error", () => {
            console.error("❌ Video.js error:", player.error());
          });
        }
      }, 0); // ensures DOM render done

      return () => {
        clearTimeout(timeout);
        if (playerRef.current) {
          playerRef.current.dispose();
          playerRef.current = null;
        }
      };
    }, [src]);

    // Update source when src changes
    useEffect(() => {
      if (playerRef.current && src) {
        playerRef.current.src({ src, type: "video/mp4" });
      }
    }, [src]);

    // Handle play/pause based on isActive
    useEffect(() => {
      if (!playerRef.current) return;

      if (isActive) {
        playerRef.current.play()?.catch((err) => {
          console.warn("⚠️ Autoplay prevented:", err);
        });
      } else {
        playerRef.current.pause();
      }
    }, [isActive]);

    return (
      <div data-vjs-player className="w-full h-full">
        <video
          ref={videoRef}
          className="video-js vjs-big-play-centered w-full h-full"
          playsInline
        />
      </div>
    );
  }
);

VideoPlayer.displayName = "VideoPlayer";
export default VideoPlayer;
