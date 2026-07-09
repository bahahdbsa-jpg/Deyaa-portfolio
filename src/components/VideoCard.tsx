"use client";

import { motion } from "framer-motion";
import ClinicalImage from "./ClinicalImage";
import { Play } from "lucide-react";
import { VideoItem } from "@/types";
import { useVideoModal } from "@/context/VideoModalContext";

interface VideoCardProps {
  video: VideoItem;
  index?: number;
}

export default function VideoCard({ video, index = 0 }: VideoCardProps) {
  const { openVideo } = useVideoModal();
  const isPlayable =
    (video.videoType === "file" && video.videoSrc) ||
    (video.videoType === "youtube" && video.youtubeUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group cursor-pointer"
      onClick={() => openVideo(video)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openVideo(video);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Play ${video.title}`}
    >
      <div className="glass-card glow-border-hover overflow-hidden">
        <div className="relative aspect-video overflow-hidden">
          <ClinicalImage
            src={video.thumbnail}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-navy/40 transition-colors group-hover:bg-navy/30" />

          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-cyan/50 bg-navy/60 backdrop-blur-sm transition-all group-hover:border-mint group-hover:shadow-[0_0_30px_rgba(93,248,216,0.4)]"
            >
              <Play size={24} className="ml-1 text-mint" fill="currentColor" />
            </motion.div>
          </div>

          <span className="absolute bottom-3 right-3 rounded-md bg-navy/80 px-2 py-1 text-xs text-white/80 backdrop-blur-sm">
            {video.duration}
          </span>

          {!isPlayable && (
            <span className="absolute left-3 top-3 rounded-md bg-navy/80 px-2 py-1 text-xs text-white/60 backdrop-blur-sm">
              Coming soon
            </span>
          )}
        </div>

        <div className="p-5">
          <span className="rounded-full border border-cyan/20 bg-teal/20 px-2.5 py-0.5 text-xs text-cyan">
            {video.type}
          </span>
          <h3 className="mt-3 font-display text-lg font-semibold text-white">
            {video.title}
          </h3>
          <p className="mt-1 text-sm text-white/60">{video.description}</p>
        </div>
      </div>
    </motion.div>
  );
}
