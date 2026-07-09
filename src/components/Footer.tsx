import Image from "next/image";
import { DOCTOR_NAME, DOCTOR_SPECIALIZATION } from "@/types";

export default function Footer() {
  return (
    <footer className="border-t border-cyan/10 bg-navy/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="text-center">
          <Image
            src="/deyaa-logo.png"
            alt={`${DOCTOR_NAME} logo`}
            width={280}
            height={80}
            className="mx-auto mb-4 h-auto w-56 md:w-64"
          />
          <h3 className="font-display text-xl font-bold text-white">
            {DOCTOR_NAME}
          </h3>
          <p className="mt-2 text-sm text-white/60">
            Specialist in {DOCTOR_SPECIALIZATION}.
          </p>
          <p className="mt-4 text-sm italic text-cyan/80">
            Precision in every detail.
            <br />
            Excellence in every case.
          </p>
        </div>

        <div className="mt-8 border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-white/40">
            &copy; 2025 {DOCTOR_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
