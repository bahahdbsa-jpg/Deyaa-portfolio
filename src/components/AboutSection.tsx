"use client";

import { motion } from "framer-motion";
import { GraduationCap, Target, Heart } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { DOCTOR_NAME, DOCTOR_SPECIALIZATION } from "@/types";

const highlights = [
  {
    icon: GraduationCap,
    title: "Specialized Training",
    description:
      "Advanced expertise in endodontics, restorative dentistry, and fixed prosthodontics with continuous professional development.",
  },
  {
    icon: Target,
    title: "Evidence-Based Practice",
    description:
      "Every treatment is guided by current research, modern techniques, and meticulous clinical documentation.",
  },
  {
    icon: Heart,
    title: "Patient-Centered Care",
    description:
      "Focused on restoring function, esthetics, and patient comfort through precision dentistry.",
  },
];

export default function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-navy/30">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-medium uppercase tracking-widest text-cyan">
              About the Doctor
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
              {DOCTOR_NAME}
            </h2>
            <p className="mt-2 text-lg text-mint/80">{DOCTOR_SPECIALIZATION}</p>
            <p className="mt-6 leading-relaxed text-white/70">
              {DOCTOR_NAME} is a dental specialist dedicated to delivering
              exceptional clinical outcomes through precision endodontic
              treatment, conservative restorative dentistry, and comprehensive
              fixed prosthodontic rehabilitation.
            </p>
            <p className="mt-4 leading-relaxed text-white/70">
              This portfolio showcases a curated collection of clinical cases
              documented with high-quality photography, radiographs, and
              treatment journey presentations — reflecting a commitment to
              clinical excellence and continuous learning.
            </p>
          </div>

          <div className="space-y-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card glow-border flex gap-4 p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan/30 bg-teal/20">
                  <item.icon className="text-cyan" size={22} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/60">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
