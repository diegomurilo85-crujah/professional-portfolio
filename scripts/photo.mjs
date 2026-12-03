// Builds web versions of the profile photo. The original is NOT committed.
// Usage: node scripts/photo.mjs <path-to-original>
// Resize only (no retouching); sharp drops EXIF/ICC/XMP unless asked to keep them.
import sharp from 'sharp';

const src = process.argv[2];
if (!src) throw new Error('Usage: node scripts/photo.mjs <path-to-original>');

const out = [
  ['public/photo-640.webp', 640],
  ['public/photo-320.webp', 320],
  ['public/avatar-80.webp', 80],
];
for (const [file, size] of out) {
  await sharp(src).resize(size, size, { fit: 'cover', position: 'attention' }).webp({ quality: 82 }).toFile(file);
  const m = await sharp(file).metadata();
  if (m.exif || m.xmp || m.iptc) throw new Error(`${file} still has metadata`);
  console.log(file, `${m.width}x${m.height}`);
}
