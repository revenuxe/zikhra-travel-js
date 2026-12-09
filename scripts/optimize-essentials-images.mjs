import fs from "node:fs/promises";
import sharp from "sharp";

const photos = [
  ["visa-indian", "photo-1706880471208-88328ff11505"],
  ["flights-optimized", "photo-1436491865332-7a61a109cc05"],
  ["hotels-optimized", "photo-1566073771259-6a8506099945"],
  ["transfers-optimized", "photo-1449965408869-eaa3f722e40d"],
];

for (const [name, photo] of photos.filter(([name]) => !process.argv[2] || name === process.argv[2])) {
  const response = await fetch(`https://images.unsplash.com/${photo}?fit=max&w=1600&q=90&fm=jpg`);
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  const source = Buffer.from(await response.arrayBuffer());
  for (const width of [320, 480, 800, 1600]) {
    let quality = width === 1600 ? 66 : 70;
    let output;
    const budget = width === 1600 ? 100 * 1024 : Infinity;
    do {
      output = await sharp(source).rotate().resize({ width, height: width === 1600 ? 900 : undefined, fit: "cover", position: "attention", withoutEnlargement: true })
        .webp({ quality, effort: 6 }).toBuffer();
      quality -= 4;
    } while (output.length > budget && quality >= 26);
    await fs.writeFile(`public/travel/essentials-${name}-${width}.webp`, output);
    console.log(`${name} ${width}px: ${(output.length / 1024).toFixed(1)} KB`);
  }
}
