// Points the menu JSON at whatever photos are sitting in public/images.
// Match is by filename: paneer-tikka-twist.jpg -> the pizza with that slug.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, extname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const imagesDir = join(here, '..', 'public', 'images');
const dataDir = join(here, '..', '..', 'backend', 'src', 'data');

const ALLOWED = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.svg'];

async function filesBySlug(folder) {
  let entries;
  try {
    entries = await readdir(join(imagesDir, folder));
  } catch {
    return new Map();
  }
  const map = new Map();
  for (const file of entries) {
    const ext = extname(file).toLowerCase();
    if (!ALLOWED.includes(ext)) continue;
    map.set(basename(file, extname(file)).toLowerCase(), `/images/${folder}/${file}`);
  }
  return map;
}

async function link(jsonFile, folder, label) {
  const path = join(dataDir, jsonFile);
  const rows = JSON.parse(await readFile(path, 'utf8'));
  const found = await filesBySlug(folder);

  const linked = [];
  const missing = [];

  const dropped = [];

  for (const row of rows) {
    const match = found.get(row.slug.toLowerCase());
    if (match) {
      if (row.image !== match) linked.push(`${row.slug} -> ${match}`);
      row.image = match;
    } else if (row.image.startsWith('/images/')) {
      // the photo it used to point at is gone, go back to the drawn artwork
      row.image = `/art/${folder}/${row.slug}.svg`;
      dropped.push(row.slug);
    } else {
      missing.push(row.slug);
    }
  }

  await writeFile(path, `${JSON.stringify(rows, null, 2)}\n`, 'utf8');

  console.log(`\n${label}`);
  if (linked.length) {
    linked.forEach((line) => console.log(`  linked  ${line}`));
  } else {
    console.log('  nothing new to link');
  }
  if (dropped.length) {
    console.log('  photo gone, put back on the drawn artwork:');
    dropped.forEach((slug) => console.log(`    ${slug}`));
  }
  if (missing.length) {
    console.log(`  still on the drawn artwork (no file in public/images/${folder}/):`);
    missing.forEach((slug) => console.log(`    ${slug}`));
  }

  const unused = [...found.keys()].filter((slug) => !rows.some((r) => r.slug.toLowerCase() === slug));
  if (unused.length) {
    console.log('  ignored, filename matches no slug:');
    unused.forEach((slug) => console.log(`    ${slug}`));
  }
}

await link('pizzas.json', 'pizzas', 'Pizzas');
await link('ingredients.json', 'ingredients', 'Ingredients');
console.log('\nDone. Restart the API if it is not already reloading.\n');
