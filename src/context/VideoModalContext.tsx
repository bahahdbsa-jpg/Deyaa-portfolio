"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { VideoItem } from "@/types";

interface VideoModalContextType {
  openVideo: (video: VideoItem) => void;
  closeVideo: () => void;
}

const VideoModalContext = createContext<VideoModalContextType | null>(null);

export function useVideoModal() {
  const context = useContext(VideoModalContext);
  if (!context) {
    throw new Error("useVideoModal must be used within VideoModalProvider");
  }
  return context;
}

export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const openVideo = useCallback((video: VideoItem) => {
    setActiveVideo(video);
  }, []);

  const closeVideo = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setActiveVideo(null);
  }, []);

  useEffect(() => {
    if (!activeVideo) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeVideo, closeVideo]);

  const hasPlayableVideo =
    activeVideo?.videoType === "file" && activeVideo.videoSrc;

  return (
    <VideoModalContext.Provider value={{ openVideo, closeVideo }}>
      {children}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/95 p-4 backdrop-blur-md"
            onClick={closeVideo}
          >
            <button
              onClick={closeVideo}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              aria-label="Close video"
            >
              <X size={24} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              {hasPlayableVideo ? (
                <video
                  ref={videoRef}
                  src={activeVideo.videoSrc}
                  controls
                  autoPlay
                  className="w-full rounded-xl"
                  playsInline
                />
              ) : activeVideo.videoType === "youtube" &&
                activeVideo.youtubeUrl ? (
                <iframe
                  src={activeVideo.youtubeUrl}
                  title={activeVideo.title}
                  className="aspect-video w-full rounded-xl"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="glass-card flex aspect-video flex-col items-center justify-center p-8 text-center">
                  <p className="font-display text-xl text-white">
                    {activeVideo.title}
                  </p>
                  <p className="mt-2 text-sm text-white/60">
                    Video coming soon
                  </p>
                </div>
              )}

              <div className="mt-4 text-center">
                <h3 className="font-display text-lg font-semibold text-white">
                  {activeVideo.title}
                </h3>
                <p className="mt-1 text-sm text-white/60">
                  {activeVideo.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </VideoModalContext.Provider>
  );
}
