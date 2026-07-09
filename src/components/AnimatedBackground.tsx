"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export default function AnimatedBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generated: Particle[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 5,
      duration: Math.random() * 4 + 4,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Animated gradient overlay */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(111, 209, 215, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(93, 248, 216, 0.1) 0%, transparent 40%), radial-gradient(ellipse at 60% 80%, rgba(59, 117, 151, 0.2) 0%, transparent 50%)",
        }}
      />

      {/* Wave lines */}
      <svg
        className="absolute bottom-0 left-0 w-full opacity-10"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <motion.path
          fill="none"
          stroke="#6FD1D7"
          strokeWidth="1"
          d="M0,160 C360,80 720,240 1080,160 C1260,120 1380,140 1440,160"
          animate={{
            d: [
              "M0,160 C360,80 720,240 1080,160 C1260,120 1380,140 1440,160",
              "M0,180 C360,260 720,100 1080,180 C1260,220 1380,200 1440,180",
              "M0,160 C360,80 720,240 1080,160 C1260,120 1380,140 1440,160",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          fill="none"
          stroke="#5DF8D8"
          strokeWidth="0.5"
          d="M0,200 C360,120 720,280 1080,200 C1260,160 1380,180 1440,200"
          animate={{
            d: [
              "M0,200 C360,120 720,280 1080,200 C1260,160 1380,180 1440,200",
              "M0,220 C360,300 720,140 1080,220 C1260,260 1380,240 1440,220",
              "M0,200 C360,120 720,280 1080,200 C1260,160 1380,180 1440,200",
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-cyan/30"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(111, 209, 215, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(111, 209, 215, 0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
