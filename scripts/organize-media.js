/**
 * Organizes media files into public/cases, public/videos, public/thumbnails.
 * Run: node scripts/organize-media.js
 */
const fs = require("fs");
const path = require("path");

const projectRoot = path.join(__dirname, "..");
const casesDir = path.join(projectRoot, "public", "cases");
const videosDir = path.join(projectRoot, "public", "videos");
const thumbnailsDir = path.join(projectRoot, "public", "thumbnails");

[casesDir, videosDir, thumbnailsDir].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

function copyFile(src, dest) {
  if (!fs.existsSync(src)) {
    console.warn(`SKIP (missing): ${src}`);
    return false;
  }
  fs.copyFileSync(src, dest);
  console.log(`COPIED: ${path.basename(src)} -> ${path.relative(projectRoot, dest)}`);
  return true;
}

const caseMappings = [
  ["extracted_first_10_images_no_frame/01_upper4_access_cavity.png", "public/cases/rct-upper-4-access-cavity.png"],
  ["extracted_first_10_images_no_frame/02_upper4_master_cone.png", "public/cases/rct-upper-4-master-cone.png"],
  ["extracted_first_10_images_no_frame/03_upper4_obturation.png", "public/cases/rct-upper-4-obturation.png"],
  ["extracted_first_10_images_no_frame/04_upper6_access_cavity.png", "public/cases/rct-upper-6-access-cavity.png"],
  ["extracted_first_10_images_no_frame/05_upper6_master_cone.png", "public/cases/rct-upper-6-master-cone.png"],
  ["extracted_first_10_images_no_frame/06_upper6_obturation.png", "public/cases/rct-upper-6-obturation.png"],
  ["extracted_first_10_images_no_frame/07_lower6_access_cavity.png", "public/cases/rct-lower-6-access-cavity.png"],
  ["extracted_first_10_images_no_frame/08_lower6_master_cone.png", "public/cases/rct-lower-6-master-cone.png"],
  ["extracted_first_10_images_no_frame/09_lower6_obturation.png", "public/cases/rct-lower-6-obturation.png"],
  ["extracted_first_10_images_no_frame/10_mol_complex_before.png", "public/cases/mol-complex-before.png"],
  ["extracted_remaining_images_no_frame/11_mol_complex_after.png", "public/cases/mol-complex-after.png"],
  ["extracted_remaining_images_no_frame/12_class1_before.png", "public/cases/class-1-before.png"],
  ["extracted_remaining_images_no_frame/13_class1_after.png", "public/cases/class-1-after.png"],
  ["extracted_remaining_images_no_frame/14_additional_clinical_view_blue_top.png", "public/cases/additional-clinical-view-blue-top.png"],
  ["extracted_remaining_images_no_frame/15_additional_clinical_view_blue_bottom.png", "public/cases/additional-clinical-view-blue-bottom.png"],
  ["extracted_remaining_images_no_frame/16_additional_clinical_view_oral_top.png", "public/cases/additional-clinical-view-oral-top.png"],
  ["extracted_remaining_images_no_frame/17_additional_clinical_view_oral_bottom.png", "public/cases/additional-clinical-view-oral-bottom.png"],
  ["extracted_remaining_images_no_frame/18_upper_left_4_and_5_xray.png", "public/cases/rct-upper-4-pre-operative-xray.png"],
  ["extracted_remaining_images_no_frame/19_lower_right_6_rct_xray_before.png", "public/cases/rct-lower-6-pre-operative-xray.png"],
  ["extracted_remaining_images_no_frame/20_lower_right_6_final_xray_after.png", "public/cases/rct-lower-6-post-operative-xray.png"],
  ["fixed1.jpeg", "public/cases/fixed-prosthodontics-prep.jpeg"],
  ["fixed2.jpeg", "public/cases/fixed-prosthodontics-result.jpeg"],
];

const videoMappings = [
  ["reel.MOV", "public/videos/root-canal-treatment.mp4"],
  ["14.mp4", "public/videos/endodontic-case-walkthrough.mp4"],
  ["fatima after v.mp4", "public/videos/restorative-case-review.mp4"],
];

const thumbnailMappings = [
  ["endodontic_treatment_cycle.png", "public/thumbnails/endodontic-treatment-cycle.png"],
  ["pre-obrative.png", "public/thumbnails/pre-operative-radiograph.png"],
];

const archiveMappings = [
  ["access.png", "public/cases/_archive/access-root-generic.png"],
  ["master cone.png", "public/cases/_archive/master-cone-root-generic.png"],
  ["working length.png", "public/cases/_archive/working-length-root-generic.png"],
  ["obturation.png", "public/cases/_archive/obturation-root-generic.png"],
  ["pre-obrative.png", "public/cases/_archive/pre-operative-root-generic.png"],
  ["fatima before.jpeg", "public/cases/_archive/fatima-before.jpeg"],
  ["fatima after.jpeg", "public/cases/_archive/fatima-after.jpeg"],
];

function runMappings(mappings) {
  let count = 0;
  for (const [src, dest] of mappings) {
    const srcPath = path.join(projectRoot, src);
    const destPath = path.join(projectRoot, dest);
    const destFolder = path.dirname(destPath);
    if (!fs.existsSync(destFolder)) fs.mkdirSync(destFolder, { recursive: true });
    if (copyFile(srcPath, destPath)) count++;
  }
  return count;
}

console.log("=== Organizing case images ===");
const caseCount = runMappings(caseMappings);
console.log("\n=== Organizing videos ===");
const videoCount = runMappings(videoMappings);
console.log("\n=== Organizing thumbnails ===");
const thumbCount = runMappings(thumbnailMappings);
console.log("\n=== Archiving unmapped root files ===");
const archiveCount = runMappings(archiveMappings);

console.log(`\nDone: ${caseCount} cases, ${videoCount} videos, ${thumbCount} thumbnails, ${archiveCount} archived.`);
