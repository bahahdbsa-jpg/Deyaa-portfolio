const fs = require("fs");
const path = require("path");

async function main() {
  const sharp = require("sharp");
  const root = path.join(__dirname, "..");
  const input = path.join(root, "Deyaa logo.png");
  const output = path.join(root, "public", "deyaa-logo.png");

  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixels = Buffer.from(data);

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    const isNearWhite = r > 210 && g > 210 && b > 210;
    const isCheckerGray =
      Math.abs(r - g) < 12 &&
      Math.abs(g - b) < 12 &&
      r >= 175 &&
      r <= 235;

    if (isNearWhite || isCheckerGray) {
      pixels[i + 3] = 0;
    }
  }

  fs.mkdirSync(path.dirname(output), { recursive: true });

  await sharp(pixels, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4,
    },
  })
    .png()
    .toFile(output);

  console.log("Saved transparent logo to public/deyaa-logo.png");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
