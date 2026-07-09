# Media Mapping

Documentation of all media files organized for the DEY'A AL-DEEN ABU-FARASH clinical portfolio website.

**Date organized:** July 2026  
**Script used:** `scripts/organize-media.js` (copy-first strategy; originals preserved in project root and extract folders)

---

## Case Images (`/public/cases/`)

| Original File | New File | Used In |
|---|---|---|
| `extracted_first_10_images_no_frame/01_upper4_access_cavity.png` | `/public/cases/rct-upper-4-access-cavity.png` | RCT for Upper 4 — Access cavity |
| `extracted_first_10_images_no_frame/02_upper4_master_cone.png` | `/public/cases/rct-upper-4-master-cone.png` | RCT for Upper 4 — Master cone |
| `extracted_first_10_images_no_frame/03_upper4_obturation.png` | `/public/cases/rct-upper-4-obturation.png` | RCT for Upper 4 — Obturation |
| `extracted_remaining_images_no_frame/18_upper_left_4_and_5_xray.png` | `/public/cases/rct-upper-4-pre-operative-xray.png` | RCT for Upper 4 — Pre-operative radiograph |
| `extracted_first_10_images_no_frame/04_upper6_access_cavity.png` | `/public/cases/rct-upper-6-access-cavity.png` | RCT for Upper 6 — Access cavity |
| `extracted_first_10_images_no_frame/05_upper6_master_cone.png` | `/public/cases/rct-upper-6-master-cone.png` | RCT for Upper 6 — Master cone |
| `extracted_first_10_images_no_frame/06_upper6_obturation.png` | `/public/cases/rct-upper-6-obturation.png` | RCT for Upper 6 — Obturation |
| `extracted_first_10_images_no_frame/07_lower6_access_cavity.png` | `/public/cases/rct-lower-6-access-cavity.png` | RCT for Lower 6 — Access cavity |
| `extracted_first_10_images_no_frame/08_lower6_master_cone.png` | `/public/cases/rct-lower-6-master-cone.png` | RCT for Lower 6 — Master cone |
| `extracted_first_10_images_no_frame/09_lower6_obturation.png` | `/public/cases/rct-lower-6-obturation.png` | RCT for Lower 6 — Obturation |
| `extracted_remaining_images_no_frame/19_lower_right_6_rct_xray_before.png` | `/public/cases/rct-lower-6-pre-operative-xray.png` | RCT for Lower 6 — Pre-operative radiograph |
| `extracted_remaining_images_no_frame/20_lower_right_6_final_xray_after.png` | `/public/cases/rct-lower-6-post-operative-xray.png` | RCT for Lower 6 — Post-operative radiograph |
| `extracted_first_10_images_no_frame/10_mol_complex_before.png` | `/public/cases/mol-complex-before.png` | MOL Complex Restoration — Before |
| `extracted_remaining_images_no_frame/11_mol_complex_after.png` | `/public/cases/mol-complex-after.png` | MOL Complex Restoration — After |
| `extracted_remaining_images_no_frame/12_class1_before.png` | `/public/cases/class-1-before.png` | Class I Restoration — Before |
| `extracted_remaining_images_no_frame/13_class1_after.png` | `/public/cases/class-1-after.png` | Class I Restoration — After |
| `extracted_remaining_images_no_frame/14_additional_clinical_view_blue_top.png` | `/public/cases/additional-clinical-view-blue-top.png` | MOL Complex Restoration — Additional clinical view |
| `extracted_remaining_images_no_frame/15_additional_clinical_view_blue_bottom.png` | `/public/cases/additional-clinical-view-blue-bottom.png` | MOL Complex Restoration — Additional clinical view |
| `extracted_remaining_images_no_frame/16_additional_clinical_view_oral_top.png` | `/public/cases/additional-clinical-view-oral-top.png` | MOL Complex Restoration — Additional clinical view |
| `extracted_remaining_images_no_frame/17_additional_clinical_view_oral_bottom.png` | `/public/cases/additional-clinical-view-oral-bottom.png` | MOL Complex Restoration — Additional clinical view |
| `fixed1.jpeg` (project root) | `/public/cases/fixed-prosthodontics-prep.jpeg` | Fixed Prosthodontics — Tooth preparation |
| `fixed2.jpeg` (project root) | `/public/cases/fixed-prosthodontics-result.jpeg` | Fixed Prosthodontics — Prosthetic result |

---

## Video Files (`/public/videos/`)

| Original File | New File | Used In |
|---|---|---|
| `reel.MOV` (project root) | `/public/videos/root-canal-treatment.mp4` | Video Showcase — Root Canal Treatment |
| `14.mp4` (project root) | `/public/videos/endodontic-case-walkthrough.mp4` | Video Showcase — Endodontic Case Walkthrough |
| `fatima after v.mp4` (project root) | `/public/videos/restorative-case-review.mp4` | Video Showcase — Restorative Case Review |

**Note:** Fixed Prosthodontics Review video card has no dedicated video file yet — displays "Coming soon" placeholder until a video is added.

---

## Thumbnails (`/public/thumbnails/`)

| Original File | New File | Used In |
|---|---|---|
| `endodontic_treatment_cycle.png` (project root) | `/public/thumbnails/endodontic-treatment-cycle.png` | Root Canal Treatment video thumbnail |
| `pre-obrative.png` (project root) | `/public/thumbnails/pre-operative-radiograph.png` | Available for future use |

---

## Archived / Unmapped Files (`/public/cases/_archive/`)

These root-level files could not be confidently assigned to a specific case (likely duplicates or alternate views). They were copied to `_archive/` for safety:

| Original File | Archive Location | Notes |
|---|---|---|
| `access.png` | `_archive/access-root-generic.png` | Generic endodontic access view — may duplicate a numbered extract |
| `master cone.png` | `_archive/master-cone-root-generic.png` | Generic master cone view |
| `working length.png` | `_archive/working-length-root-generic.png` | Generic working length view |
| `obturation.png` | `_archive/obturation-root-generic.png` | Generic obturation view |
| `pre-obrative.png` | `_archive/pre-operative-root-generic.png` | Also copied to thumbnails |
| `fatima before.jpeg` | `_archive/fatima-before.jpeg` | Patient before photo — may relate to restorative video |
| `fatima after.jpeg` | `_archive/fatima-after.jpeg` | Patient after photo — may relate to restorative video |

**Manual review recommended:** If any archived file should replace or supplement a case image, move it to `/public/cases/` with the correct name and update `src/data/cases.ts`.

---

## Source Folders (preserved)

Original extract folders were **not deleted**:

- `extracted_first_10_images_no_frame/`
- `extracted_remaining_images_no_frame/`

Root originals were **not deleted** — copies were made to `public/`.

---

## Website Data Files Updated

- `src/data/cases.ts` — all case image paths
- `src/data/videos.ts` — video sources with `videoType: "file"` and `videoSrc`
- `src/types/index.ts` — `DOCTOR_NAME` constant, `VideoItem` with `videoType` / `videoSrc` / `youtubeUrl`

---

## Doctor Name

All references updated to:

**DEY'A AL-DEEN ABU-FARASH**

Defined in `src/types/index.ts` as `DOCTOR_NAME` and imported across components.
