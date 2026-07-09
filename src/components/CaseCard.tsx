"use client";

import { motion } from "framer-motion";
import ClinicalImage from "./ClinicalImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ClinicalCase } from "@/types";

interface CaseCardProps {
  caseData: ClinicalCase;
  index?: number;
}

export default function CaseCard({ caseData, index = 0 }: CaseCardProps) {
  const coverImage = caseData.images[0]?.src || "/cases/placeholder.png";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="glass-card glow-border-hover overflow-hidden transition-all duration-500">
        <div className="relative aspect-[4/3] overflow-hidden">
          <ClinicalImage
            src={coverImage}
            alt={caseData.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-60" />
          <span className="absolute left-4 top-4 rounded-full border border-cyan/30 bg-navy/70 px-3 py-1 text-xs font-medium text-cyan backdrop-blur-sm">
            {caseData.category}
          </span>
        </div>

        <div className="p-5">
          <h3 className="font-display text-lg font-semibold text-white">
            {caseData.title}
          </h3>
          {caseData.subtitle && (
            <p className="mt-1 text-sm text-mint/80">{caseData.subtitle}</p>
          )}
          <p className="mt-2 line-clamp-2 text-sm text-white/60">
            {caseData.diagnosis}
          </p>

          <Link
            href={`/cases/${caseData.id}`}
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan transition-colors hover:text-mint"
          >
            View Case
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
