import { palette } from './palette.mjs';

// the illustrations used on the home page and the empty states

export function logoSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="Pizzeria logo">
  <title>Pizzeria</title>
  <circle cx="60" cy="60" r="58" fill="#1c1917" />
  <circle cx="60" cy="60" r="50" fill="${palette.crustEdge}" />
  <path d="M 60 18 L 96 84 A 40 40 0 0 1 24 84 Z" fill="${palette.dough}" />
  <path d="M 60 28 L 88 80 A 32 32 0 0 1 32 80 Z" fill="${palette.cheese}" />
  <circle cx="60" cy="60" r="6" fill="#c93b2c" />
  <circle cx="46" cy="74" r="5" fill="#c93b2c" />
  <circle cx="74" cy="74" r="5" fill="#c93b2c" />
  <circle cx="60" cy="80" r="4" fill="#4f9b52" />
</svg>
`;
}

export function faviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <path d="M 32 4 L 60 56 A 30 30 0 0 1 4 56 Z" fill="${palette.crustEdge}" />
  <path d="M 32 14 L 53 54 A 24 24 0 0 1 11 54 Z" fill="${palette.cheese}" />
  <circle cx="32" cy="34" r="5" fill="#c93b2c" />
  <circle cx="22" cy="48" r="4" fill="#c93b2c" />
  <circle cx="42" cy="48" r="4" fill="#c93b2c" />
</svg>
`;
}

export function heroSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 520" width="600" height="520" role="img" aria-label="A freshly baked pizza with one slice lifted away">
  <title>Freshly baked pizza</title>
  <defs>
    <radialGradient id="heroGlow" cx="50%" cy="45%" r="60%">
      <stop offset="0%" stop-color="#ffd88a" stop-opacity="0.55" />
      <stop offset="100%" stop-color="#ffd88a" stop-opacity="0" />
    </radialGradient>
  </defs>
  <circle cx="300" cy="250" r="240" fill="url(#heroGlow)" />
  <circle cx="60" cy="90" r="10" fill="#c93b2c" opacity="0.85" />
  <circle cx="540" cy="120" r="8" fill="#4f9b52" opacity="0.85" />
  <circle cx="90" cy="420" r="7" fill="#f6c72e" opacity="0.85" />
  <ellipse cx="300" cy="470" rx="200" ry="26" fill="${palette.ink}" opacity="0.08" />
  <circle cx="300" cy="252" r="190" fill="${palette.crustEdgeDark}" />
  <circle cx="300" cy="248" r="186" fill="${palette.crustEdge}" />
  <circle cx="300" cy="248" r="168" fill="${palette.dough}" />
  <circle cx="300" cy="248" r="158" fill="${palette.sauce}" />
  <circle cx="300" cy="248" r="150" fill="${palette.cheese}" />
  <path d="M 300 248 L 430 174 A 150 150 0 0 1 430 322 Z" fill="${palette.sauceDark}" opacity="0.22" />
  <g fill="#c93b2c">
    <circle cx="238" cy="182" r="20" />
    <circle cx="212" cy="292" r="17" />
    <circle cx="330" cy="330" r="19" />
    <circle cx="352" cy="196" r="15" />
  </g>
  <g fill="#4f9b52">
    <circle cx="290" cy="230" r="11" />
    <circle cx="258" cy="344" r="9" />
    <circle cx="382" cy="272" r="10" />
  </g>
  <g fill="#f6c72e">
    <ellipse cx="268" cy="252" rx="8" ry="6" />
    <ellipse cx="322" cy="188" rx="8" ry="6" />
    <ellipse cx="228" cy="238" rx="7" ry="5" />
  </g>
  <g transform="translate(452 96) rotate(18)">
    <path d="M 0 0 L 150 -34 A 154 154 0 0 1 150 42 Z" fill="${palette.crustEdge}" />
    <path d="M 12 2 L 138 -26 A 130 130 0 0 1 138 32 Z" fill="${palette.cheese}" />
    <circle cx="70" cy="0" r="14" fill="#c93b2c" />
    <circle cx="112" cy="14" r="10" fill="#c93b2c" />
    <circle cx="104" cy="-16" r="8" fill="#4f9b52" />
  </g>
</svg>
`;
}

export function ingredientsSceneSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 360" width="520" height="360" role="img" aria-label="Fresh dough, tomatoes, peppers and herbs laid out on a dark prep board">
  <title>Fresh ingredients on a prep board</title>
  <rect width="520" height="360" rx="18" fill="#2a2422" />
  <g opacity="0.1" stroke="#f5e9d8" stroke-width="2">
    <path d="M 0 90 H 520 M 0 180 H 520 M 0 270 H 520" />
  </g>
  <g transform="translate(150 190)">
    <ellipse cx="0" cy="72" rx="112" ry="16" fill="#000000" opacity="0.25" />
    <circle r="86" fill="#f0dcb8" />
    <circle r="86" fill="none" stroke="#d9c093" stroke-width="4" />
    <ellipse cx="-26" cy="-24" rx="24" ry="16" fill="#fbf1dc" opacity="0.7" />
  </g>
  <g transform="translate(360 120)">
    <circle r="42" fill="#d94b3d" />
    <circle r="30" fill="#ef8a7c" opacity="0.5" />
    <path d="M -6 -40 q 8 -12 14 -4 q 8 -8 10 2" fill="none" stroke="#4f8b3c" stroke-width="6" stroke-linecap="round" />
  </g>
  <g transform="translate(438 232)">
    <path d="M -34 0 q 0 -40 34 -40 q 34 0 34 40 q 0 34 -34 34 q -34 0 -34 -34 z" fill="#4f9b52" />
    <path d="M 0 -40 v -14" stroke="#356d38" stroke-width="8" stroke-linecap="round" />
  </g>
  <g transform="translate(300 268)">
    <ellipse rx="46" ry="20" fill="#f6c72e" />
    <path d="M -34 0 h 68 M -30 -8 h 60 M -30 8 h 60" stroke="#d3a112" stroke-width="4" stroke-linecap="round" />
  </g>
  <g transform="translate(70 76)" fill="#4f8b3c">
    <path d="M 0 0 q 26 -22 46 4 q -26 22 -46 -4 z" />
    <path d="M 52 26 q 26 -22 46 4 q -26 22 -46 -4 z" opacity="0.8" />
  </g>
</svg>
`;
}

export function chefSceneSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 360" width="520" height="360" role="img" aria-label="A chef holding a pizza beside a stone oven">
  <title>Our chefs at the oven</title>
  <rect width="520" height="360" rx="18" fill="#f6ede0" />
  <g transform="translate(376 120)">
    <path d="M -84 150 v -104 a 84 84 0 0 1 168 0 v 104 z" fill="#c9b49a" />
    <path d="M -60 150 v -92 a 60 60 0 0 1 120 0 v 92 z" fill="#8a7360" />
    <path d="M -40 150 v -76 a 40 40 0 0 1 80 0 v 76 z" fill="#3a2f27" />
    <path d="M -22 150 q 4 -34 22 -34 q 18 0 22 34 z" fill="#f08a2c" opacity="0.9" />
    <circle cx="0" cy="132" r="10" fill="#ffd06a" />
  </g>
  <g transform="translate(170 118)">
    <path d="M -46 44 q 0 -30 46 -30 q 46 0 46 30 v 108 h -92 z" fill="#fbfbfb" />
    <path d="M -46 96 h 92" stroke="#e3e0d8" stroke-width="4" />
    <circle cx="0" cy="-4" r="34" fill="#e8b98f" />
    <path d="M -34 -12 q 0 -26 34 -26 q 34 0 34 26 z" fill="#3a2f27" />
    <path d="M -40 -22 q -6 -34 20 -30 q 8 -16 22 -6 q 20 -10 24 12 q 22 4 12 24 z" fill="#ffffff" />
    <circle cx="-12" cy="0" r="3.4" fill="#3a2f27" />
    <circle cx="12" cy="0" r="3.4" fill="#3a2f27" />
    <path d="M -10 14 q 10 8 20 0" stroke="#3a2f27" stroke-width="3" fill="none" stroke-linecap="round" />
    <path d="M 40 60 l 76 -28" stroke="#c9a06a" stroke-width="10" stroke-linecap="round" />
    <circle cx="128" cy="26" r="26" fill="#e2a24c" />
    <circle cx="128" cy="26" r="19" fill="#f5cb62" />
    <circle cx="122" cy="20" r="4" fill="#c93b2c" />
    <circle cx="134" cy="32" r="4" fill="#c93b2c" />
  </g>
</svg>
`;
}

export function deliverySceneSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 360" width="520" height="360" role="img" aria-label="A kitchen timer set to forty five minutes">
  <title>45 minute delivery promise</title>
  <rect width="520" height="360" rx="18" fill="#fff6e6" />
  <g transform="translate(178 196)">
    <ellipse cx="0" cy="104" rx="108" ry="14" fill="${palette.ink}" opacity="0.08" />
    <circle r="98" fill="#e8e2d8" />
    <circle r="88" fill="#fbf8f2" />
    <path d="M 0 -88 A 88 88 0 0 1 76 44 L 0 0 Z" fill="#e8552f" opacity="0.9" />
    <circle r="10" fill="#3a2f27" />
    <g stroke="#3a2f27" stroke-width="4" stroke-linecap="round">
      <path d="M 0 -80 v 12" />
      <path d="M 0 80 v -12" />
      <path d="M -80 0 h 12" />
      <path d="M 80 0 h -12" />
    </g>
    <rect x="-14" y="-116" width="28" height="20" rx="6" fill="#3a2f27" />
  </g>
  <g transform="translate(316 176)" fill="#3a2f27" font-family="Georgia, 'Times New Roman', serif">
    <text x="0" y="0" font-size="56" font-weight="700">45</text>
    <text x="0" y="36" font-size="23">minutes</text>
    <text x="0" y="66" font-size="15" opacity="0.7">oven to doorstep</text>
  </g>
</svg>
`;
}

export function emptyCartSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 200" width="260" height="200" role="img" aria-label="An empty pizza box">
  <title>Empty cart</title>
  <path d="M 40 70 h 180 l 16 96 a 8 8 0 0 1 -8 9 H 32 a 8 8 0 0 1 -8 -9 z" fill="#e2c9a4" />
  <path d="M 40 70 h 180 l -12 -34 a 8 8 0 0 0 -8 -6 H 60 a 8 8 0 0 0 -8 6 z" fill="#f0dcb8" />
  <path d="M 74 116 h 112" stroke="#c9a97a" stroke-width="8" stroke-linecap="round" />
  <circle cx="130" cy="150" r="8" fill="#c9a97a" />
</svg>
`;
}

export function successSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="240" height="200" role="img" aria-label="Order confirmed">
  <title>Order confirmed</title>
  <circle cx="120" cy="96" r="70" fill="#e7f4e4" />
  <path d="M 88 98 l 22 24 l 44 -52" fill="none" stroke="#3f8f45" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" />
  <ellipse cx="120" cy="180" rx="72" ry="10" fill="${palette.ink}" opacity="0.07" />
</svg>
`;
}
