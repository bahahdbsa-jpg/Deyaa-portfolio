"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function SectionWrapper({
  id,
  children,
  className,
  delay = 0,
}: SectionWrapperProps) {
  const { ref, isInView } = useInView();

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={cn("relative py-20 md:py-28", className)}
    >
      {children}
    </motion.section>
  );
}
