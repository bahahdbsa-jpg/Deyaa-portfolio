"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import ClinicalImage from "./ClinicalImage";
import { treatmentJourneys } from "@/data/journeys";
import { useLightbox } from "@/context/LightboxContext";

export default function TreatmentJourney() {
  const { openLightbox } = useLightbox();

  return (
    <SectionWrapper id="journey">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-cyan">
            Treatment Journey
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
            From Diagnosis to Result
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/60">
            A structured approach to clinical documentation across specialties.
          </p>
        </div>

        <div className="space-y-16">
          {treatmentJourneys.map((journey, ji) => (
            <motion.div
              key={journey.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ji * 0.1 }}
            >
              <h3 className="mb-6 font-display text-2xl font-semibold text-mint">
                {journey.category}
              </h3>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {journey.steps.map((step, si) => {
                  const lightboxImages = journey.steps.map((s) => ({
                    src: s.image,
                    label: `${journey.category} — ${s.title}`,
                  }));

                  return (
                    <div key={step.title} className="relative">
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: si * 0.1 }}
                        onClick={() => openLightbox(lightboxImages, si)}
                        className="group w-full rounded-2xl border border-cyan/20 bg-white/5 p-4 text-left transition-all hover:border-cyan/40 hover:bg-white/[0.07]"
                      >
                        <div className="relative w-full overflow-hidden rounded-xl bg-white/5">
                          <div className="relative h-[280px] w-full md:h-[340px] lg:h-[380px]">
                            <ClinicalImage
                              src={step.image}
                              alt={step.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          </div>
                        </div>
                        <h4 className="mt-4 text-xl font-semibold text-cyan">
                          {step.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-white/70">
                          {step.description}
                        </p>
                      </motion.button>

                      {si < journey.steps.length - 1 && (
                        <ArrowRight
                          size={24}
                          className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-cyan/40 lg:block"
                          aria-hidden
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
