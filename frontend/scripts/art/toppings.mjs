import { palette } from './palette.mjs';

// one small drawing per topping, stamped onto the pizza base
const renderers = {
  pepperoni({ random }) {
    const dots = Array.from({ length: 5 }, () => {
      const angle = random() * Math.PI * 2;
      const distance = random() * 11;
      return `<circle cx="${(Math.cos(angle) * distance).toFixed(1)}" cy="${(Math.sin(angle) * distance).toFixed(1)}" r="${(1.4 + random() * 1.4).toFixed(1)}" fill="#8f2418" opacity="0.75" />`;
    }).join('');
    return `<circle r="17" fill="#c93b2c" /><circle r="17" fill="none" stroke="#9c2a1d" stroke-width="2" />${dots}`;
  },

  chicken() {
    return `<path d="M -14 -8 q 6 -8 15 -5 q 12 4 12 12 q 0 9 -12 10 q -14 1 -17 -6 q -3 -7 2 -11 z" fill="#e3bd82" stroke="#ba8d4c" stroke-width="1.5" stroke-linejoin="round" /><path d="M -8 -4 l 16 4 M -9 3 l 15 4" stroke="#b8843f" stroke-width="2" stroke-linecap="round" opacity="0.7" />`;
  },

  'chicken-sausage'() {
    return `<ellipse rx="15" ry="11" fill="#dc9184" stroke="#b96c60" stroke-width="1.5" /><circle cx="-5" cy="-2" r="2" fill="#f3c3b8" /><circle cx="4" cy="3" r="2.4" fill="#f3c3b8" /><circle cx="6" cy="-4" r="1.6" fill="#f3c3b8" />`;
  },

  mushroom() {
    return `<path d="M -15 2 q 0 -15 15 -15 q 15 0 15 15 z" fill="#e9d7b8" stroke="#c2a87f" stroke-width="1.5" stroke-linejoin="round" /><path d="M -6 2 q 0 9 6 9 q 6 0 6 -9 z" fill="#f4ead6" stroke="#c2a87f" stroke-width="1.5" stroke-linejoin="round" />`;
  },

  'black-beans'() {
    return `<ellipse rx="9" ry="6" fill="#3c2b23" /><ellipse rx="9" ry="6" fill="none" stroke="#241813" stroke-width="1.2" /><ellipse cx="-2.5" cy="-1.8" rx="2.6" ry="1.4" fill="#6b5245" opacity="0.8" />`;
  },

  'black-olive'({ hole }) {
    return `<circle r="11" fill="#3a3040" /><circle r="11" fill="none" stroke="#241d29" stroke-width="1.4" /><circle r="4.6" fill="${hole}" />`;
  },

  'green-olive'() {
    return `<circle r="11" fill="#9caf4f" /><circle r="11" fill="none" stroke="#7c8d3a" stroke-width="1.4" /><circle r="4.6" fill="#c9482f" />`;
  },

  jalapeno() {
    return `<circle r="10" fill="#5ba03c" /><circle r="10" fill="none" stroke="#3f7827" stroke-width="1.4" /><circle r="5" fill="#e7f2cf" /><path d="M -3 -3 l 6 6 M 3 -3 l -6 6" stroke="#5ba03c" stroke-width="1.6" stroke-linecap="round" />`;
  },

  tomato() {
    return `<circle r="13" fill="#d94b3d" /><circle r="13" fill="none" stroke="#ab3226" stroke-width="1.6" /><circle r="9" fill="#ef8a7c" /><path d="M 0 -9 v 18 M -9 0 h 18" stroke="#d94b3d" stroke-width="2.4" stroke-linecap="round" />`;
  },

  'red-paprika'() {
    return `<path d="M -13 6 q 4 -11 14 -12 q 10 -1 12 5 q 2 7 -8 10 q -12 4 -18 -3 z" fill="#cf3b2f" stroke="#a52a20" stroke-width="1.4" stroke-linejoin="round" /><path d="M 11 -6 q 6 -3 9 -8" stroke="#4f8b3c" stroke-width="3" stroke-linecap="round" fill="none" />`;
  },

  paneer() {
    return `<rect x="-11" y="-11" width="22" height="22" rx="4" fill="#fbf6e8" stroke="#cbb894" stroke-width="1.5" /><path d="M -5 -4 h 10 M -5 3 h 7" stroke="#e5d9bf" stroke-width="2" stroke-linecap="round" />`;
  },

  'fried-onion'() {
    return `<path d="M -13 0 a 13 13 0 0 1 26 0" fill="none" stroke="#dd9a4f" stroke-width="4.5" stroke-linecap="round" /><path d="M -8 3 a 8 8 0 0 1 16 0" fill="none" stroke="#efbe80" stroke-width="3.5" stroke-linecap="round" />`;
  },

  capsicum({ hole }) {
    return `<circle r="12" fill="#4f9b52" /><circle r="12" fill="none" stroke="#3a7a3d" stroke-width="1.4" /><circle r="6.5" fill="${hole}" /><path d="M -12 0 h 5 M 12 0 h -5 M 0 -12 v 5" stroke="#3a7a3d" stroke-width="1.6" />`;
  },

  'sweet-corn'({ random }) {
    return Array.from({ length: 4 }, (unused, index) => {
      const angle = (index / 4) * Math.PI * 2 + random();
      const x = (Math.cos(angle) * 5.5).toFixed(1);
      const y = (Math.sin(angle) * 5.5).toFixed(1);
      return `<ellipse cx="${x}" cy="${y}" rx="4.6" ry="3.6" fill="#f6c72e" stroke="#d3a112" stroke-width="1" />`;
    }).join('');
  },

  'extra-cheese'() {
    return `<path d="M -13 7 q -2 -12 9 -14 q 12 -2 16 7 q 3 8 -8 9 q -14 2 -17 -2 z" fill="#f7d266" stroke="#d9ad35" stroke-width="1.4" stroke-linejoin="round" /><circle cx="-4" cy="0" r="2.4" fill="#e2b843" /><circle cx="5" cy="3" r="1.8" fill="#e2b843" />`;
  },
};

export function drawTopping(slug, random, holeFill = palette.cheese) {
  const renderer = renderers[slug];
  if (!renderer) {
    throw new Error(`No artwork defined for topping "${slug}".`);
  }
  return renderer({ random, hole: holeFill });
}

export const toppingSlugs = Object.keys(renderers);
