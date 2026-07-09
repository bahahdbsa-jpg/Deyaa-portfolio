"use client";

import Link from "next/link";
import ClinicalImage from "./ClinicalImage";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Clock, User, ZoomIn } from "lucide-react";
import { ClinicalCase, DOCTOR_NAME } from "@/types";
import CaseTimeline from "./CaseTimeline";
import ImageGallery from "./ImageGallery";
import CaseCard from "./CaseCard";
import { getRelatedCases } from "@/data/cases";
import { useLightbox } from "@/context/LightboxContext";

interface CaseDetailsProps {
  caseData: ClinicalCase;
}

export default function CaseDetails({ caseData }: CaseDetailsProps) {
  const { openLightbox } = useLightbox();
  const relatedCases = getRelatedCases(caseData.id, caseData.category);
  const beforeAfterImages = caseData.images.filter(
    (img) =>
      img.label.toLowerCase().includes("before") ||
      img.label.toLowerCase().includes("after")
  );

  const heroImage = caseData.images[0];

  return (
    <div className="bg-hero-gradient pt-24">
      <div className="mx-auto max-w-7xl px-4 pb-16 md:px-8 md:pb-24">
        <Link
          href="/#cases"
          className="mb-8 inline-flex items-center gap-2 text-sm text-cyan transition-colors hover:text-mint"
        >
          <ArrowLeft size={16} />
          Back to Cases
        </Link>

        {/* Header + sidebar */}
        <div className="grid gap-10 lg:grid-cols-3 lg:items-start">
          <div className="space-y-8 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="rounded-full border border-cyan/30 bg-teal/20 px-3 py-1 text-xs text-cyan">
                {caseData.category}
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
                {caseData.title}
              </h1>
              {caseData.subtitle && (
                <p className="mt-2 text-lg text-mint/80">{caseData.subtitle}</p>
              )}
              <p className="mt-4 text-base leading-relaxed text-white/70">
                {caseData.description}
              </p>
            </motion.div>

            {/* Featured main image */}
            {heroImage && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                onClick={() => openLightbox(caseData.images, 0)}
                className="group w-full text-left"
              >
                <div className="relative w-full overflow-hidden rounded-2xl border border-cyan/20 bg-white/5">
                  <div className="relative h-[280px] w-full sm:h-[340px] md:h-[420px] lg:h-[460px]">
                    <ClinicalImage
                      src={heroImage.src}
                      alt={heroImage.label}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      priority
                    />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/70 to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="flex w-full items-center justify-between p-4">
                        <span className="text-sm font-medium text-white md:text-base">
                          {heroImage.label}
                        </span>
                        <ZoomIn size={22} className="text-cyan" />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-cyan md:text-base">
                  {heroImage.label} — tap to enlarge
                </p>
              </motion.button>
            )}

            <CaseTimeline steps={caseData.timeline} />
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card glow-border space-y-5 p-6 lg:sticky lg:top-28"
            >
              <h3 className="font-display text-lg font-semibold text-white">
                Case Information
              </h3>
              <div className="space-y-4">
                <InfoRow label="Diagnosis" value={caseData.diagnosis} />
                <InfoRow
                  label="Treatment Type"
                  value={caseData.treatmentType || caseData.category}
                />
                <InfoRow label="Tooth" value={caseData.tooth} />
                <InfoRow
                  label="Treatment Duration"
                  value={caseData.duration || "N/A"}
                />
                <InfoRow
                  label="Operator"
                  value={DOCTOR_NAME}
                  icon={<User size={14} />}
                />
              </div>
              {caseData.outcome && (
                <div className="rounded-xl border border-mint/20 bg-mint/5 p-4">
                  <p className="text-xs uppercase tracking-wider text-mint/70">
                    Outcome
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    {caseData.outcome}
                  </p>
                </div>
              )}
            </motion.div>

            {caseData.techniques && caseData.techniques.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card glow-border p-6"
              >
                <h3 className="mb-4 font-display text-lg font-semibold text-white">
                  Techniques & Materials
                </h3>
                <ul className="space-y-2">
                  {caseData.techniques.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2 text-sm text-white/70"
                    >
                      <Clock size={14} className="shrink-0 text-cyan" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>

        {/* Full-width media sections */}
        <div className="mt-12 space-y-12 md:mt-16">
          {beforeAfterImages.length >= 2 && (
            <div>
              <h3 className="mb-6 font-display text-xl font-semibold text-white md:text-2xl">
                Before & After
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {beforeAfterImages.map((img, index) => (
                  <motion.button
                    key={img.src}
                    type="button"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    onClick={() => openLightbox(beforeAfterImages, index)}
                    className="group w-full text-left"
                  >
                    <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                      <div className="relative h-[280px] w-full md:h-[360px] lg:h-[420px]">
                        <ClinicalImage
                          src={img.src}
                          alt={img.label}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </div>
                    <p className="mt-3 text-center text-sm font-medium text-cyan md:text-base">
                      {img.label}
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          <ImageGallery images={caseData.images} />

          <div>
            <h3 className="mb-6 font-display text-xl font-semibold text-white md:text-2xl">
              Case Videos
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[1, 2].map((v) => (
                <div
                  key={v}
                  className="glass-card flex h-[220px] items-center justify-center overflow-hidden md:h-[280px]"
                >
                  <div className="text-center">
                    <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-cyan/30 bg-teal/20">
                      <Play size={28} className="ml-1 text-cyan" />
                    </div>
                    <p className="text-sm text-white/50">
                      Video placeholder {v}
                    </p>
                    <p className="text-xs text-white/30">
                      Replace with clinical video
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {relatedCases.length > 0 && (
          <div className="mt-16 md:mt-20">
            <h2 className="mb-8 font-display text-2xl font-bold text-white">
              Related Cases
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCases.map((c, i) => (
                <CaseCard key={c.id} caseData={c} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-white/40">{label}</p>
      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-white">
        {icon}
        {value}
      </p>
    </div>
  );
}
