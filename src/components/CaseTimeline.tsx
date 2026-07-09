"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface CaseTimelineProps {
  steps: string[];
}

export default function CaseTimeline({ steps }: CaseTimelineProps) {
  return (
    <div className="relative">
      <h3 className="mb-6 font-display text-xl font-semibold text-white">
        Treatment Timeline
      </h3>
      <div className="space-y-0">
        {steps.map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative flex gap-4 pb-8 last:pb-0"
          >
            {index < steps.length - 1 && (
              <div className="absolute left-[15px] top-8 h-full w-px bg-gradient-to-b from-cyan/50 to-transparent" />
            )}
            <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan/40 bg-teal/30">
              <CheckCircle2 size={16} className="text-mint" />
            </div>
            <div className="pt-1">
              <p className="font-medium text-white">{step}</p>
              <p className="text-sm text-white/40">Step {index + 1}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
