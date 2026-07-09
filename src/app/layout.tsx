import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { LightboxProvider } from "@/context/LightboxContext";
import { VideoModalProvider } from "@/context/VideoModalContext";
import Navbar from "@/components/Navbar";
import {
  DOCTOR_NAME,
} from "@/types";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: `${DOCTOR_NAME} | Clinical Case Portfolio`,
  description: `Clinical case portfolio of ${DOCTOR_NAME}, featuring endodontic, restorative, operative, and fixed prosthodontic cases with clinical documentation and video showcases.`,
  keywords: [
    "dental portfolio",
    "endodontics",
    "restorative dentistry",
    "prosthodontics",
    "clinical cases",
    DOCTOR_NAME,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased">
        <LightboxProvider>
          <VideoModalProvider>
            <Navbar />
            {children}
          </VideoModalProvider>
        </LightboxProvider>
      </body>
    </html>
  );
}
