import { TreatmentJourney } from "@/types";

export const treatmentJourneys: TreatmentJourney[] = [
  {
    id: "endodontics",
    category: "Endodontics",
    steps: [
      {
        title: "Before",
        description: "Pre-operative radiograph",
        image: "/cases/rct-lower-6-pre-operative-xray.png",
      },
      {
        title: "Treatment",
        description: "Access cavity, working length, master cone",
        image: "/cases/rct-upper-6-access-cavity.png",
      },
      {
        title: "After",
        description: "Final obturation",
        image: "/cases/rct-upper-6-obturation.png",
      },
    ],
  },
  {
    id: "restorative",
    category: "Restorative",
    steps: [
      {
        title: "Before",
        description: "Caries / Defect",
        image: "/cases/class-1-before.png",
      },
      {
        title: "Restoration",
        description: "Composite placement",
        image: "/cases/mol-complex-before.png",
      },
      {
        title: "After",
        description: "Final result",
        image: "/cases/class-1-after.png",
      },
    ],
  },
  {
    id: "prosthodontics",
    category: "Prosthodontics",
    steps: [
      {
        title: "Before",
        description: "Prepared abutments",
        image: "/cases/fixed-prosthodontics-prep.jpeg",
      },
      {
        title: "Prosthetic Phase",
        description: "4 Unit FPD planning",
        image: "/cases/fixed-prosthodontics-prep.jpeg",
      },
      {
        title: "After",
        description: "Final prosthetic result",
        image: "/cases/fixed-prosthodontics-result.jpeg",
      },
    ],
  },
];
