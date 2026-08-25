import { palette } from './palette.mjs';
import { seededRandom, scatter } from './random.mjs';
import { drawTopping } from './toppings.mjs';
import { escapeXml } from './xml.mjs';

const SIZE = 400;
const CENTER = SIZE / 2;

function cheeseBlobs(random) {
  return Array.from({ length: 14 }, () => {
    const angle = random() * Math.PI * 2;
    const distance = random() * 140;
    const x = (CENTER + Math.cos(angle) * distance).toFixed(1);
    const y = (CENTER + Math.sin(angle) * distance).toFixed(1);
    const rx = (10 + random() * 20).toFixed(1);
    const ry = (7 + random() * 12).toFixed(1);
    const rotation = (random() * 180).toFixed(0);
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${palette.cheeseLight}" opacity="0.55" transform="rotate(${rotation} ${x} ${y})" />`;
  }).join('');
}

function crustBubbles(random) {
  return Array.from({ length: 18 }, (unused, index) => {
    const angle = (index / 18) * Math.PI * 2 + random() * 0.2;
    const distance = 172 + random() * 8;
    const x = (CENTER + Math.cos(angle) * distance).toFixed(1);
    const y = (CENTER + Math.sin(angle) * distance).toFixed(1);
    const r = (3 + random() * 4).toFixed(1);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${palette.char}" opacity="0.2" />`;
  }).join('');
}

// draws base + sauce + cheese, then the toppings on top
export function buildPizzaSvg({ seed, toppings, title }) {
  const random = seededRandom(seed);
  const perTopping = toppings.length <= 2 ? 7 : toppings.length <= 4 ? 5 : 4;
  const placements = scatter(random, toppings.length * perTopping, 140);

  const toppingLayer = placements
    .map((point, index) => {
      const slug = toppings[index % toppings.length];
      const x = (CENTER + point.x).toFixed(1);
      const y = (CENTER + point.y).toFixed(1);
      const scale = point.scale.toFixed(2);
      const rotation = point.rotation.toFixed(0);
      return `<g transform="translate(${x} ${y}) rotate(${rotation}) scale(${scale})">${drawTopping(slug, random, palette.cheese)}</g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <defs>
    <radialGradient id="bake" cx="42%" cy="36%" r="72%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35" />
      <stop offset="70%" stop-color="#ffffff" stop-opacity="0" />
    </radialGradient>
  </defs>
  <ellipse cx="${CENTER}" cy="${SIZE - 24}" rx="150" ry="18" fill="${palette.ink}" opacity="0.08" />
  <circle cx="${CENTER}" cy="${CENTER}" r="188" fill="${palette.crustEdgeDark}" />
  <circle cx="${CENTER}" cy="${CENTER}" r="184" fill="${palette.crustEdge}" />
  ${crustBubbles(random)}
  <circle cx="${CENTER}" cy="${CENTER}" r="166" fill="${palette.dough}" />
  <circle cx="${CENTER}" cy="${CENTER}" r="158" fill="${palette.sauce}" />
  <circle cx="${CENTER}" cy="${CENTER}" r="152" fill="${palette.cheese}" />
  ${cheeseBlobs(random)}
  ${toppingLayer}
  <circle cx="${CENTER}" cy="${CENTER}" r="188" fill="url(#bake)" />
</svg>
`;
}

// small square tile for the ingredient picker
export function buildIngredientSvg({ slug, name }) {
  const random = seededRandom(`ingredient-${slug}`);
  const spots = [
    { x: 80, y: 62, s: 1.35, r: -12 },
    { x: 54, y: 100, s: 1.05, r: 24 },
    { x: 106, y: 100, s: 1.05, r: -30 },
  ];
  const layer = spots
    .map((spot) => `<g transform="translate(${spot.x} ${spot.y}) rotate(${spot.r}) scale(${spot.s})">${drawTopping(slug, random, palette.plate)}</g>`)
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160" role="img" aria-label="${escapeXml(name)}">
  <title>${escapeXml(name)}</title>
  <circle cx="80" cy="80" r="72" fill="${palette.plateRim}" />
  <circle cx="80" cy="80" r="66" fill="${palette.plate}" />
  ${layer}
</svg>
`;
}
