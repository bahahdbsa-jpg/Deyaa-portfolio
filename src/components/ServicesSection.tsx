"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Sparkles,
  Layers,
  Camera,
  LucideIcon,
} from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { services } from "@/data/services";

const iconMap: Record<string, LucideIcon> = {
  Activity,
  Sparkles,
  Layers,
  Camera,
};

export default function ServicesSection() {
  return (
    <SectionWrapper id="services" className="bg-navy/50">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-cyan">
            Services
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
            Clinical Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/60">
            Comprehensive dental care with a focus on precision, evidence-based
            treatment, and clinical documentation.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Activity;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card glow-border-hover group p-6 transition-all"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan/30 bg-teal/20 transition-all group-hover:border-mint/50 group-hover:shadow-[0_0_20px_rgba(93,248,216,0.2)]">
                  <Icon className="text-cyan transition-colors group-hover:text-mint" size={24} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
