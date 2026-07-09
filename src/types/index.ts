export interface CaseImage {
  label: string;
  src: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  diagnosis: string;
  tooth: string;
  description: string;
  images: CaseImage[];
  timeline: string[];
  treatmentType?: string;
  duration?: string;
  techniques?: string[];
  outcome?: string;
  createdAt?: string;
}

export type VideoSourceType = "file" | "youtube";

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  type: string;
  duration: string;
  thumbnail: string;
  videoType: VideoSourceType;
  videoSrc?: string;
  youtubeUrl?: string;
}

export interface JourneyStep {
  title: string;
  description: string;
  image: string;
}

export interface TreatmentJourney {
  id: string;
  category: string;
  steps: JourneyStep[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export const DOCTOR_NAME = "DEY'A AL-DEEN ABU-FARASH";
export const DOCTOR_SPECIALIZATION =
  "Endodontics, Restorative Dentistry & Fixed Prosthodontics";
