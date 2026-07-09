import { ClinicalCase } from "@/types";

export const clinicalCases: ClinicalCase[] = [
  {
    id: "rct-upper-4",
    title: "RCT for Upper 4",
    category: "Endodontics",
    diagnosis: "Symptomatic irreversible pulpitis",
    tooth: "Upper 4",
    description:
      "Endodontic treatment documented through access cavity preparation, master cone verification, and final obturation.",
    images: [
      {
        label: "Pre-operative radiograph",
        src: "/cases/rct-upper-4-pre-operative-xray.png",
      },
      { label: "Access cavity", src: "/cases/rct-upper-4-access-cavity.png" },
      { label: "Master cone", src: "/cases/rct-upper-4-master-cone.png" },
      { label: "Obturation", src: "/cases/rct-upper-4-obturation.png" },
    ],
    timeline: [
      "Pre-operative",
      "Access Cavity",
      "Working Length",
      "Master Cone",
      "Obturation",
    ],
    treatmentType: "Endodontic Treatment",
    duration: "90 minutes",
    techniques: [
      "Rotary Endodontics",
      "Apex Locator",
      "Rubber Dam Isolation",
      "Bioceramic Sealer",
    ],
    outcome:
      "Successful treatment with complete restoration and patient comfort.",
    createdAt: "2025-03-15",
  },
  {
    id: "rct-upper-6",
    title: "RCT for Upper 6",
    category: "Endodontics",
    diagnosis: "Symptomatic irreversible pulpitis",
    tooth: "Upper 6",
    description:
      "Root canal treatment for upper first molar with full clinical and radiographic documentation.",
    images: [
      { label: "Access cavity", src: "/cases/rct-upper-6-access-cavity.png" },
      { label: "Master cone", src: "/cases/rct-upper-6-master-cone.png" },
      { label: "Obturation", src: "/cases/rct-upper-6-obturation.png" },
    ],
    timeline: [
      "Pre-operative",
      "Access Cavity",
      "Working Length",
      "Master Cone",
      "Obturation",
    ],
    treatmentType: "Endodontic Treatment",
    duration: "120 minutes",
    techniques: [
      "Rotary Endodontics",
      "Apex Locator",
      "Rubber Dam Isolation",
      "Warm Vertical Obturation",
    ],
    outcome:
      "Successful molar endodontic treatment with complete canal obturation.",
    createdAt: "2025-02-20",
  },
  {
    id: "rct-lower-6",
    title: "RCT for Lower 6",
    category: "Endodontics",
    diagnosis: "Symptomatic irreversible pulpitis",
    tooth: "Lower 6",
    description:
      "Lower molar endodontic treatment showing access cavity, master cone verification, and final obturation.",
    images: [
      {
        label: "Pre-operative radiograph",
        src: "/cases/rct-lower-6-pre-operative-xray.png",
      },
      { label: "Access cavity", src: "/cases/rct-lower-6-access-cavity.png" },
      { label: "Master cone", src: "/cases/rct-lower-6-master-cone.png" },
      { label: "Obturation", src: "/cases/rct-lower-6-obturation.png" },
      {
        label: "Post-operative radiograph",
        src: "/cases/rct-lower-6-post-operative-xray.png",
      },
    ],
    timeline: [
      "Pre-operative",
      "Access Cavity",
      "Working Length",
      "Master Cone",
      "Obturation",
    ],
    treatmentType: "Endodontic Treatment",
    duration: "100 minutes",
    techniques: [
      "Rotary Endodontics",
      "Apex Locator",
      "Rubber Dam Isolation",
      "Bioceramic Sealer",
    ],
    outcome:
      "Successful lower molar treatment with optimal canal shaping and obturation.",
    createdAt: "2025-01-10",
  },
  {
    id: "mol-complex-restoration",
    title: "MOL Complex Restoration",
    category: "Operative Dentistry",
    diagnosis: "Complex restorative case",
    tooth: "MOL",
    description:
      "Multi-surface composite restoration with pre-operative and post-operative documentation.",
    images: [
      { label: "Before", src: "/cases/mol-complex-before.png" },
      { label: "After", src: "/cases/mol-complex-after.png" },
      {
        label: "Clinical view (blue field, occlusal)",
        src: "/cases/additional-clinical-view-blue-top.png",
      },
      {
        label: "Clinical view (blue field, detail)",
        src: "/cases/additional-clinical-view-blue-bottom.png",
      },
      {
        label: "Clinical view (oral, occlusal)",
        src: "/cases/additional-clinical-view-oral-top.png",
      },
      {
        label: "Clinical view (oral, detail)",
        src: "/cases/additional-clinical-view-oral-bottom.png",
      },
    ],
    timeline: [
      "Before",
      "Isolation",
      "Preparation",
      "Composite Placement",
      "Finishing & Polishing",
      "Final Result",
    ],
    treatmentType: "Composite Restoration",
    duration: "75 minutes",
    techniques: [
      "Rubber Dam Isolation",
      "Composite Resin",
      "Layering Technique",
      "Finishing & Polishing",
    ],
    outcome:
      "Excellent esthetic and functional restoration with natural morphology.",
    createdAt: "2025-04-05",
  },
  {
    id: "class-1-restoration",
    title: "Class I Restoration",
    category: "Restorative Dentistry",
    diagnosis: "Conservative composite restoration",
    tooth: "Posterior tooth",
    description:
      "Class I composite restoration case showing cavity preparation and final restoration.",
    images: [
      { label: "Before", src: "/cases/class-1-before.png" },
      { label: "After", src: "/cases/class-1-after.png" },
    ],
    timeline: [
      "Before",
      "Isolation",
      "Preparation",
      "Composite Placement",
      "Finishing & Polishing",
      "Final Result",
    ],
    treatmentType: "Composite Restoration",
    duration: "45 minutes",
    techniques: [
      "Rubber Dam Isolation",
      "Composite Resin",
      "Conservative Preparation",
      "Finishing & Polishing",
    ],
    outcome:
      "Conservative restoration preserving maximum tooth structure with excellent seal.",
    createdAt: "2025-05-12",
  },
  {
    id: "fixed-prosthodontics-left-side",
    title: "Fixed Prosthodontics",
    subtitle: "4 Unit FPD on Left Side",
    category: "Prosthodontics",
    diagnosis: "Fixed partial denture rehabilitation",
    tooth: "Left side",
    description:
      "A fixed prosthodontic rehabilitation case involving a 4-unit fixed partial denture on the left side, focused on restoring function, esthetics, and occlusal harmony.",
    images: [
      {
        label: "Tooth preparation",
        src: "/cases/fixed-prosthodontics-prep.jpeg",
      },
      {
        label: "Prosthetic result",
        src: "/cases/fixed-prosthodontics-result.jpeg",
      },
    ],
    timeline: [
      "Pre-operative View",
      "Tooth Preparation",
      "Impression / Digital Scan",
      "Try-in",
      "Final Cementation",
      "Post-operative Result",
    ],
    treatmentType: "Fixed Partial Denture",
    duration: "Multiple visits",
    techniques: [
      "Fixed Prosthodontic Planning",
      "Tooth Preparation",
      "Digital / Conventional Impression",
      "Try-in Verification",
    ],
    outcome:
      "Successful prosthetic rehabilitation with restored function, esthetics, and occlusal harmony.",
    createdAt: "2025-06-01",
  },
];

export function getCaseById(id: string): ClinicalCase | undefined {
  return clinicalCases.find((c) => c.id === id);
}

export function getRelatedCases(
  currentId: string,
  category: string,
  limit = 3
): ClinicalCase[] {
  return clinicalCases
    .filter((c) => c.id !== currentId && c.category === category)
    .slice(0, limit);
}

export const caseCategories = [
  "All",
  "Endodontics",
  "Restorative",
  "Operative",
  "Prosthodontics",
] as const;

export function matchesCategoryFilter(
  caseCategory: string,
  filter: string
): boolean {
  if (filter === "All") return true;
  if (filter === "Restorative")
    return caseCategory === "Restorative Dentistry";
  if (filter === "Operative") return caseCategory === "Operative Dentistry";
  return caseCategory === filter || caseCategory.includes(filter);
}
