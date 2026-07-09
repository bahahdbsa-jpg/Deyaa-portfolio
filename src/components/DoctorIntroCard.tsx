"use client";

import { motion } from "framer-motion";
import { Stethoscope, Award, Microscope } from "lucide-react";
import { DOCTOR_NAME, DOCTOR_SPECIALIZATION } from "@/types";

const specialties = [
  "Endodontics",
  "Restorative Dentistry",
  "Fixed Prosthodontics",
  "Clinical Documentation",
];

export default function DoctorIntroCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="glass-card glow-border relative overflow-hidden p-6 md:p-8"
    >
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan/10 blur-2xl" />
      <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-mint/10 blur-2xl" />

      <div className="relative">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan/30 bg-gradient-to-br from-teal/40 to-navy/60">
            <Stethoscope className="text-mint" size={28} />
          </div>
          <div>
            <h3 className="font-display text-base font-bold leading-snug text-white md:text-lg">
              {DOCTOR_NAME}
            </h3>
            <p className="text-sm text-cyan">Dental Specialist</p>
          </div>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-white/70">
          Specialist in {DOCTOR_SPECIALIZATION} with a commitment to precision,
          evidence-based treatment, and clinical excellence.
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {specialties.map((spec, i) => (
            <motion.span
              key={spec}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="rounded-full border border-cyan/20 bg-teal/20 px-3 py-1 text-xs text-cyan"
            >
              {spec}
            </motion.span>
          ))}
        </div>

        <div className="flex gap-4 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2">
            <Award className="text-mint" size={16} />
            <span className="text-xs text-white/60">425+ Cases</span>
          </div>
          <div className="flex items-center gap-2">
            <Microscope className="text-mint" size={16} />
            <span className="text-xs text-white/60">Evidence-Based</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
