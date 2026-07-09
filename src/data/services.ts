import { ServiceItem, StatItem } from "@/types";

export const services: ServiceItem[] = [
  {
    id: "endodontics",
    title: "Endodontic Treatment",
    description:
      "Root canal treatment, retreatment, diagnosis and clinical documentation.",
    icon: "Activity",
  },
  {
    id: "restorative",
    title: "Restorative Dentistry",
    description:
      "Composite restorations, esthetic restorations and conservative tooth repair.",
    icon: "Sparkles",
  },
  {
    id: "prosthodontics",
    title: "Fixed Prosthodontics",
    description:
      "Fixed partial dentures, crowns, bridges and prosthetic rehabilitation.",
    icon: "Layers",
  },
  {
    id: "documentation",
    title: "Clinical Case Documentation",
    description:
      "High-quality clinical photography, radiographs and treatment journey presentation.",
    icon: "Camera",
  },
];

export const stats: StatItem[] = [
  { id: "cases", value: 425, suffix: "+", label: "Cases Documented" },
  { id: "videos", value: 120, suffix: "+", label: "Clinical Videos" },
  { id: "restorations", value: 380, suffix: "+", label: "Restorations" },
  { id: "endodontic", value: 310, suffix: "+", label: "Endodontic Treatments" },
];
