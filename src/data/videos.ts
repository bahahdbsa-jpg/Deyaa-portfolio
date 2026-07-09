import { VideoItem } from "@/types";

export const videos: VideoItem[] = [
  {
    id: "rct-procedure",
    title: "Root Canal Treatment",
    description: "Step-by-step clinical procedure",
    type: "Procedure Video",
    duration: "12:45",
    thumbnail: "/thumbnails/endodontic-treatment-cycle.png",
    videoType: "file",
    videoSrc: "/videos/root-canal-treatment.mp4",
  },
  {
    id: "endo-walkthrough",
    title: "Endodontic Case Walkthrough",
    description: "Diagnosis, treatment and outcome",
    type: "Clinical Walkthrough",
    duration: "08:32",
    thumbnail: "/cases/rct-upper-4-obturation.png",
    videoType: "file",
    videoSrc: "/videos/endodontic-case-walkthrough.mp4",
  },
  {
    id: "restorative-review",
    title: "Restorative Case Review",
    description: "From preparation to final restoration",
    type: "Before / After Review",
    duration: "06:20",
    thumbnail: "/cases/mol-complex-after.png",
    videoType: "file",
    videoSrc: "/videos/restorative-case-review.mp4",
  },
  {
    id: "prosth-review",
    title: "Fixed Prosthodontics Review",
    description: "4 Unit FPD clinical documentation",
    type: "Case Review",
    duration: "09:15",
    thumbnail: "/cases/fixed-prosthodontics-prep.jpeg",
    videoType: "file",
    videoSrc: undefined,
  },
];
