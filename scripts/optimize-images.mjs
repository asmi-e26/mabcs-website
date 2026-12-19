import sharp from "sharp";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = "public/img";
const MAX_WIDTH = 2000;

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (/\.(jpe?g|png)$/i.test(entry.name)) files.push(full);
  }
  return files;
}

for (const file of await walk(ROOT)) {
  const input = await readFile(file);
  let img = sharp(input).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });
  img = /\.png$/i.test(file)
    ? img.png({ compressionLevel: 9 })
    : img.jpeg({ quality: 80, mozjpeg: true });
  const output = await img.toBuffer();
  if (output.length < input.length) {
    await writeFile(file, output);
    console.log(`${file}: ${(input.length / 1e6).toFixed(1)} MB to ${(output.length / 1e6).toFixed(1)} MB`);
  }
}