"use client";

import { motion } from "framer-motion";
import ClinicalImage from "./ClinicalImage";
import { ZoomIn } from "lucide-react";
import { CaseImage } from "@/types";
import { useLightbox } from "@/context/LightboxContext";

interface ImageGalleryProps {
  images: CaseImage[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  const { openLightbox } = useLightbox();

  return (
    <div>
      <h3 className="mb-6 font-display text-xl font-semibold text-white md:text-2xl">
        Clinical Gallery
      </h3>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {images.map((image, index) => (
          <motion.button
            key={image.src}
            type="button"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            onClick={() => openLightbox(images, index)}
            className="group w-full text-left"
          >
            <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <div className="relative h-[280px] w-full md:h-[300px] lg:h-[380px]">
                <ClinicalImage
                  src={image.src}
                  alt={image.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex w-full items-center justify-between p-4">
                    <span className="text-sm font-medium text-white md:text-base">
                      {image.label}
                    </span>
                    <ZoomIn size={20} className="text-cyan" />
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm font-medium text-cyan md:text-base">
              {image.label}
            </p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
