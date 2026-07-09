const fs = require("fs");
const path = require("path");

const casesDir = path.join(__dirname, "public", "cases");

const images = [
  { file: "rct-upper-4-access-cavity.png", label: "Access Cavity", case: "RCT Upper 4" },
  { file: "rct-upper-4-master-cone.png", label: "Master Cone", case: "RCT Upper 4" },
  { file: "rct-upper-4-obturation.png", label: "Obturation", case: "RCT Upper 4" },
  { file: "rct-upper-6-access-cavity.png", label: "Access Cavity", case: "RCT Upper 6" },
  { file: "rct-upper-6-master-cone.png", label: "Master Cone", case: "RCT Upper 6" },
  { file: "rct-upper-6-obturation.png", label: "Obturation", case: "RCT Upper 6" },
  { file: "rct-lower-6-access-cavity.png", label: "Access Cavity", case: "RCT Lower 6" },
  { file: "rct-lower-6-master-cone.png", label: "Master Cone", case: "RCT Lower 6" },
  { file: "rct-lower-6-obturation.png", label: "Obturation", case: "RCT Lower 6" },
  { file: "mol-complex-before.png", label: "Before", case: "MOL Complex Restoration" },
  { file: "mol-complex-after.png", label: "After", case: "MOL Complex Restoration" },
  { file: "class-1-before.png", label: "Before", case: "Class I Restoration" },
  { file: "class-1-after.png", label: "After", case: "Class I Restoration" },
  { file: "fixed-prosthodontics-prep.png", label: "Tooth Preparation", case: "Fixed Prosthodontics" },
];

function createSvg(label, caseName) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#093C5D"/>
      <stop offset="50%" style="stop-color:#3B7597"/>
      <stop offset="100%" style="stop-color:#093C5D"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect x="200" y="150" width="400" height="300" rx="20" fill="#0a4a6e" stroke="#6FD1D7" stroke-width="2" opacity="0.6"/>
  <text x="400" y="280" text-anchor="middle" fill="#6FD1D7" font-family="Arial,sans-serif" font-size="20">${label}</text>
  <text x="400" y="310" text-anchor="middle" fill="#5DF8D8" font-family="Arial,sans-serif" font-size="14">${caseName}</text>
  <text x="400" y="560" text-anchor="middle" fill="#ffffff" opacity="0.3" font-family="Arial,sans-serif" font-size="12">Replace with clinical photo</text>
</svg>`;
}

if (!fs.existsSync(casesDir)) {
  fs.mkdirSync(casesDir, { recursive: true });
}

images.forEach(({ file, label, case: caseName }) => {
  const svgPath = path.join(casesDir, file.replace(".png", ".svg"));
  if (!fs.existsSync(svgPath)) {
    fs.writeFileSync(svgPath, createSvg(label, caseName));
  }
});

// Also update cases.ts paths to use svg for dev - actually we'll update data to support both
console.log("Placeholder SVGs created in public/cases/");
