// seeded rng, otherwise the art changes every time the script runs
export function seededRandom(seed) {
  let state = 0;
  for (const character of String(seed)) {
    state = (state * 31 + character.charCodeAt(0)) >>> 0;
  }
  return function next() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// golden angle spiral + a bit of jitter, so toppings don't line up in a grid
export function scatter(random, count, radius) {
  const points = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let index = 0; index < count; index += 1) {
    const step = Math.sqrt((index + 0.65) / count) * radius;
    const angle = index * golden + random() * 0.7;
    points.push({
      x: Math.cos(angle) * step,
      y: Math.sin(angle) * step,
      rotation: random() * 360,
      scale: 0.85 + random() * 0.35,
    });
  }
  return points;
}
