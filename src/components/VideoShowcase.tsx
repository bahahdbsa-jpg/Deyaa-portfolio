"use client";

import SectionWrapper from "./SectionWrapper";
import VideoCard from "./VideoCard";
import { videos } from "@/data/videos";

export default function VideoShowcase() {
  return (
    <SectionWrapper id="videos" className="bg-navy/50">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-cyan">
            Video Library
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
            Clinical Video Showcase
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/60">
            Step-by-step clinical procedures, case walkthroughs, and treatment
            documentation videos.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {videos.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-white/40">
          Click any video card to watch clinical documentation.
        </p>
      </div>
    </SectionWrapper>
  );
}
