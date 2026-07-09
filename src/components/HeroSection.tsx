"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import AnimatedBackground from "./AnimatedBackground";
import DoctorIntroCard from "./DoctorIntroCard";
import { scrollToSection } from "@/lib/utils";
import { DOCTOR_NAME } from "@/types";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-hero-gradient pt-20"
    >
      <AnimatedBackground />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-4 inline-block rounded-full border border-cyan/30 bg-teal/20 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-cyan">
              Clinical Portfolio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Clinical Case{" "}
            <span className="bg-gradient-to-r from-cyan to-mint bg-clip-text text-transparent">
              Portfolio
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-2 font-display text-xl text-mint/90 sm:text-2xl"
          >
            Precision. Evidence. Excellence.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70"
          >
            Welcome to the clinical portfolio of {DOCTOR_NAME}. Explore a curated
            collection of endodontic, restorative, and prosthodontic cases
            documented with precision, modern techniques, and clinical
            excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollToSection("cases")}
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan to-mint px-6 py-3 font-medium text-navy transition-all hover:shadow-[0_0_30px_rgba(93,248,216,0.4)]"
            >
              View Cases
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
            <button
              onClick={() => scrollToSection("videos")}
              className="group flex items-center gap-2 rounded-xl border border-cyan/30 bg-white/5 px-6 py-3 font-medium text-white backdrop-blur-sm transition-all hover:border-mint/50 hover:bg-white/10"
            >
              <Play size={18} className="text-cyan" />
              Watch Videos
            </button>
          </motion.div>
        </div>

        <DoctorIntroCard />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-cyan/30 p-1"
        >
          <div className="h-2 w-1 rounded-full bg-cyan" />
        </motion.div>
      </motion.div>
    </section>
  );
}
