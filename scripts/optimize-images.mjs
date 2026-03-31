import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imgDir = path.join(__dirname, '..', 'public', 'images');

const images = [
  { input: 'hero-bg.png', output: 'hero-bg.webp', width: 1200, quality: 72 },
  { input: 'dentist.png', output: 'dentist.webp', width: 600, quality: 75 },
  { input: 'patient-smile.png', output: 'patient-smile.webp', width: 600, quality: 75 },
];

for (const img of images) {
  await sharp(path.join(imgDir, img.input))
    .resize(img.width)
    .webp({ quality: img.quality })
    .toFile(path.join(imgDir, img.output));
  
  const stats = await sharp(path.join(imgDir, img.output)).metadata();
  console.log(`✅ ${img.output} — ${stats.width}x${stats.height}`);
}

console.log('\\nDone! All images optimized to WebP.');
